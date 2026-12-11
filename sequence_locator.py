#!/usr/bin/env python3
"""Locate a pasted sequence in a .2bit genome by exact match - packed search.

Same contract as seqmap.py, but the anchor is searched against the RAW PACKED
bytes of the .2bit instead of decoded text. A .2bit holds 4 bases per byte, so
there is 4x less data to scan and no per-base Python decoding at all; bytes.find
is memchr-backed. Candidates are then verified by decoding only that one span
and comparing the full query, so correctness does not depend on the fast path.

Because a base can sit at any of 4 positions within a byte, the anchor is packed
in all 4 phases and each phase is searched separately.

2bit layout (spec): header 4x uint32 (sig 0x1A412743, version, seqCount,
reserved); index of (nameSize byte, name, uint32 offset); per sequence record:
dnaSize, nBlockCount, nBlockStarts[], nBlockSizes[], maskBlockCount,
maskBlockStarts[], maskBlockSizes[], reserved, then packed DNA.
Packing is 4 bases/byte, first base in the HIGH 2 bits, T=0 C=1 A=2 G=3.
N runs are recorded in the N-blocks; the bytes beneath them hold arbitrary
values, which is harmless here because every hit is verified.
"""
import struct
import time

_VAL = {'T': 0, 'C': 1, 'A': 2, 'G': 3}
_COMP = str.maketrans('ACGTNacgtn', 'TGCANtgcan')

PACKED_BLOCK = 32 << 20   # 32 MB of packed data = 128 Mbp per read
ANCHOR_LEN = 40
MAX_CANDIDATES = 5_000    # a real pasted locus has a handful; more means repetitive
MAX_ANCHOR_TRIES = 3      # a repetitive anchor is retried elsewhere in the query
PRECHECK = 128            # bases decoded to screen a candidate before full verification


def revcomp(s):
    return s.translate(_COMP)[::-1]


def pack_bases(bases):
    """Pack a multiple-of-4 base string into bytes, 2bit style."""
    out = bytearray()
    for i in range(0, len(bases), 4):
        b = 0
        for j in range(4):
            b = (b << 2) | _VAL[bases[i + j]]
        out.append(b)
    return bytes(out)


class TwoBit:
    """Minimal .2bit reader exposing the packed stream and a decoder."""

    def __init__(self, path):
        self.f = open(path, 'rb')
        sig, = struct.unpack('<I', self.f.read(4))
        if sig == 0x1A412743:
            self.e = '<'
        else:
            self.f.seek(0)
            sig, = struct.unpack('>I', self.f.read(4))
            if sig != 0x1A412743:
                raise ValueError('not a .2bit file')
            self.e = '>'
        self.version, self.count, _ = struct.unpack(self.e + 'III', self.f.read(12))

        self.index = {}
        for _ in range(self.count):
            n = self.f.read(1)[0]
            name = self.f.read(n).decode()
            off, = struct.unpack(self.e + 'I', self.f.read(4))
            self.index[name] = off

        self._rec = {}

    def record(self, name):
        """(dnaSize, nBlocks[(start,size)], packedStart) for one sequence."""
        if name in self._rec:
            return self._rec[name]
        f, e = self.f, self.e
        f.seek(self.index[name])
        dna_size, n_count = struct.unpack(e + 'II', f.read(8))
        n_starts = struct.unpack(e + '%dI' % n_count, f.read(4 * n_count)) if n_count else ()
        n_sizes = struct.unpack(e + '%dI' % n_count, f.read(4 * n_count)) if n_count else ()
        m_count, = struct.unpack(e + 'I', f.read(4))
        f.seek(8 * m_count + 4, 1)          # skip mask blocks + reserved
        packed_start = f.tell()
        rec = (dna_size, list(zip(n_starts, n_sizes)), packed_start)
        self._rec[name] = rec
        return rec

    def sequence(self, name, start, end):
        """Decode bases [start, end) 0-based. Used only to verify candidates."""
        dna_size, n_blocks, packed_start = self.record(name)
        start = max(0, start)
        end = min(end, dna_size)
        if start >= end:
            return ''
        first_byte = start >> 2
        last_byte = (end - 1) >> 2
        self.f.seek(packed_start + first_byte)
        raw = self.f.read(last_byte - first_byte + 1)

        bases = []
        lookup = 'TCAG'
        for byte in raw:
            bases.append(lookup[(byte >> 6) & 3])
            bases.append(lookup[(byte >> 4) & 3])
            bases.append(lookup[(byte >> 2) & 3])
            bases.append(lookup[byte & 3])
        off = start - first_byte * 4
        seq = bases[off:off + (end - start)]

        for nb_start, nb_size in n_blocks:          # overwrite N runs
            nb_end = nb_start + nb_size
            if nb_end <= start or nb_start >= end:
                continue
            for p in range(max(nb_start, start), min(nb_end, end)):
                seq[p - start] = 'N'
        return ''.join(seq)


def anchor_options(query, anchor_len=ANCHOR_LEN):
    """Usable (offset, anchor) pairs, best first.

    The middle of the query is preferred because pasted sequences are trimmed
    or padded at their ends far more often than in the middle. Later entries
    exist so a repetitive first choice can be retried elsewhere.
    """
    n = len(query)
    if n < anchor_len:
        anchor_len = n
    out = []
    seen = set()
    for frac in (1 / 2, 1 / 4, 3 / 4, 1 / 3, 2 / 3, 0, 1):
        off = max(0, min(int((n - anchor_len) * frac), n - anchor_len))
        if off in seen:
            continue
        seen.add(off)
        a = query[off:off + anchor_len]
        if len(a) == anchor_len and 'N' not in a:
            out.append((off, a))
    return out


def clean_sequence(text):
    """Strip FASTA headers and all whitespace; uppercase what remains."""
    lines = [l for l in str(text).splitlines()
             if not l.lstrip().startswith(('>', ';'))]
    return ''.join(''.join(lines).split()).upper()


def phase_patterns(anchor):
    """For each phase 0-3, the byte pattern and how many anchor bases precede it."""
    pats = []
    for phase in range(4):
        lead = (4 - phase) % 4
        k = (len(anchor) - lead) // 4
        if k < 4:                      # too few whole bytes to be specific
            pats.append(None)
            continue
        pats.append((pack_bases(anchor[lead:lead + 4 * k]), lead))
    return pats


def spans_match(query, genomic):
    """Exact comparison, except N on either side is a wildcard.

    A pasted sequence may carry N where the submitter's source had a gap or an
    ambiguous base; that is missing information, not evidence of a mismatch.
    """
    if len(query) != len(genomic):
        return False
    if 'N' not in query and 'N' not in genomic:
        return query == genomic          # fast path
    return all(a == b or a == 'N' or b == 'N' for a, b in zip(query, genomic))


def _scan_once(twobit_path, query, primary_only=False, attempt=0):
    """One full pass over the genome using anchor choice number `attempt`."""
    query = clean_sequence(query)
    if not query:
        return 'unmappable_query', [], {'reason': 'empty sequence'}
    bad = set(query) - set('ACGTN')
    if bad:
        return 'unmappable_query', [], {
            'reason': 'sequence contains non-DNA characters: %s'
                      % ''.join(sorted(bad))[:10]}
    tb = TwoBit(twobit_path)
    names = list(tb.index)
    if primary_only:
        names = [n for n in names if len(n) <= 5]

    qlen = len(query)
    strands = (('+', query), ('-', revcomp(query)))
    options = [anchor_options(q) for _, q in strands]
    if not all(options):
        return 'unmappable_query', [], {
            'reason': 'no unambiguous %d bp stretch in the sequence' % ANCHOR_LEN}

    targets = []
    for (strand, q), opts in zip(strands, options):
        off, anc = opts[min(attempt, len(opts) - 1)]
        targets.append((strand, q, off, phase_patterns(anc)))

    hits = []
    stats = {'candidates': 0, 'verified': 0, 'bytes': 0, 'seqs': 0}
    t0 = time.time()

    for name in names:
        dna_size, _n, packed_start = tb.record(name)
        if dna_size < qlen:
            continue
        stats['seqs'] += 1
        total_bytes = (dna_size + 3) >> 2
        overlap = 16                      # bytes; covers any anchor split
        pos = 0
        while pos < total_bytes:
            length = min(PACKED_BLOCK, total_bytes - pos)
            tb.f.seek(packed_start + pos)
            raw = tb.f.read(length)
            stats['bytes'] += len(raw)

            for strand, q, qoff, pats in targets:
                for phase, pat in enumerate(pats):
                    if pat is None:
                        continue
                    pattern, lead = pat
                    i = raw.find(pattern)
                    while i != -1:
                        gstart = (pos + i) * 4 - lead - qoff
                        if 0 <= gstart <= dna_size - qlen:
                            stats['candidates'] += 1
                            if stats['candidates'] > MAX_CANDIDATES:
                                stats['seconds'] = round(time.time() - t0, 2)
                                stats['reason'] = (
                                    'the sequence is repetitive: its anchor occurs in '
                                    'more than %d places' % MAX_CANDIDATES)
                                return 'too_repetitive', [], stats
                            # Cheap screen first: decode only the query's head.
                            # A repetitive anchor throws up many candidates and
                            # nearly all of them die here, for 128 bases instead
                            # of the whole query.
                            if qlen > PRECHECK and not spans_match(
                                    q[:PRECHECK],
                                    tb.sequence(name, gstart, gstart + PRECHECK)):
                                i = raw.find(pattern, i + 1)
                                continue
                            if spans_match(q, tb.sequence(name, gstart, gstart + qlen)):
                                stats['verified'] += 1
                                hit = {'chrom': name, 'start': gstart + 1,
                                       'end': gstart + qlen, 'strand': strand}
                                if hit not in hits:
                                    hits.append(hit)
                        i = raw.find(pattern, i + 1)

            if pos + length >= total_bytes:
                break
            pos += length - overlap

    stats['seconds'] = round(time.time() - t0, 2)
    return ('found' if hits else 'not_found'), hits, stats


def find_sequence(twobit_path, query, primary_only=False):
    """Locate `query` in the genome. Returns (status, hits, stats).

    status: 'found' | 'not_found' | 'unmappable_query' | 'too_repetitive'
    hits:   [{chrom, start, end, strand}], 1-based inclusive, every exact locus
    Every outcome is a normal return. The caller falls back to sequence-only
    mode for anything that is not 'found', and must not pick among several
    hits on the user's behalf.

    A repetitive anchor is retried at another position in the query before
    giving up, so a real locus is not refused because its middle happens to
    sit in a transposon.
    """
    total = 0.0
    for attempt in range(MAX_ANCHOR_TRIES):
        status, hits, stats = _scan_once(twobit_path, query,
                                         primary_only=primary_only,
                                         attempt=attempt)
        total += stats.get('seconds', 0) or 0
        stats['attempts'] = attempt + 1
        stats['seconds_total'] = round(total, 2)
        if status != 'too_repetitive':
            return status, hits, stats
    return status, hits, stats


if __name__ == '__main__':
    import argparse
    p = argparse.ArgumentParser()
    p.add_argument('twobit')
    p.add_argument('fasta_or_seq')
    p.add_argument('--primary-only', action='store_true')
    a = p.parse_args()
    try:
        with open(a.fasta_or_seq) as fh:
            seq = ''.join(l for l in fh.read().splitlines() if not l.startswith('>'))
    except OSError:
        seq = a.fasta_or_seq
    status, hits, stats = find_sequence(a.twobit, seq, primary_only=a.primary_only)
    print('query length:', len(''.join(seq.split())))
    print('status:', status)
    print('stats:', stats)
    for h in hits:
        print('HIT  {chrom}:{start}-{end}  strand {strand}'.format(**h))
