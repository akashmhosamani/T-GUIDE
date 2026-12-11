#!/usr/bin/env python3
"""Convert a (gzipped) FASTA to UCSC .2bit — pure-Python stand-in for faToTwoBit.

Records N runs (nBlocks) and lowercase runs (maskBlocks) like faToTwoBit.
Non-ACGTN IUPAC codes are stored as N, as faToTwoBit does.

Usage: fasta_to_2bit.py in.fa[.gz] out.2bit
"""
import gzip
import re
import struct
import sys

import numpy as np

_CODE = np.zeros(256, dtype=np.uint8)          # T=0 C=1 A=2 G=3 (others → 0, masked as N)
for ch, v in (('T', 0), ('C', 1), ('A', 2), ('G', 3)):
    _CODE[ord(ch)] = v
    _CODE[ord(ch.lower())] = v


def read_fasta(path):
    opener = gzip.open if path.endswith('.gz') else open
    name, chunks = None, []
    with opener(path, 'rb') as f:
        for line in f:
            if line.startswith(b'>'):
                if name is not None:
                    yield name, b''.join(chunks)
                name, chunks = line[1:].split()[0].decode(), []
            else:
                chunks.append(line.strip())
    if name is not None:
        yield name, b''.join(chunks)


def runs(pattern, seq):
    starts, sizes = [], []
    for m in re.finditer(pattern, seq):
        starts.append(m.start())
        sizes.append(m.end() - m.start())
    return starts, sizes


def encode(seq):
    # Anything other than ACGT (either case) is stored as an N block
    n_starts, n_sizes = runs(rb'[^ACGTacgt]+', seq)
    m_starts, m_sizes = runs(rb'[a-z]+', seq)
    codes = _CODE[np.frombuffer(seq, dtype=np.uint8)]
    pad = (-len(codes)) % 4
    if pad:
        codes = np.concatenate([codes, np.zeros(pad, dtype=np.uint8)])
    c = codes.reshape(-1, 4)
    packed = (c[:, 0] << 6) | (c[:, 1] << 4) | (c[:, 2] << 2) | c[:, 3]
    out = [struct.pack('<II', len(seq), len(n_starts))]
    out.append(struct.pack(f'<{len(n_starts)}I', *n_starts))
    out.append(struct.pack(f'<{len(n_sizes)}I', *n_sizes))
    out.append(struct.pack('<I', len(m_starts)))
    out.append(struct.pack(f'<{len(m_starts)}I', *m_starts))
    out.append(struct.pack(f'<{len(m_sizes)}I', *m_sizes))
    out.append(struct.pack('<I', 0))
    out.append(packed.astype(np.uint8).tobytes())
    return b''.join(out)


def main(src, dst):
    records = [(name, encode(seq)) for name, seq in read_fasta(src)]
    index_size = sum(1 + len(n.encode()) + 4 for n, _ in records)
    offset = 16 + index_size
    with open(dst, 'wb') as out:
        out.write(struct.pack('<IIII', 0x1A412743, 0, len(records), 0))
        for name, rec in records:
            nb = name.encode()
            out.write(struct.pack('<B', len(nb)) + nb + struct.pack('<I', offset))
            offset += len(rec)
        if offset >= 2 ** 32:
            raise SystemExit('Output exceeds 4 GB (2bit v0 limit)')
        for _, rec in records:
            out.write(rec)
    print(f'{dst}: {len(records)} sequences')


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
