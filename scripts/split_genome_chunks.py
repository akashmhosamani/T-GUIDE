"""
One-time script to split large genome .2bit files into per-chromosome chunks.
Run once for wheat and barley to enable low-memory off-target analysis.

Uses a streaming 2bit writer so peak RAM stays ~50 MB per chromosome
regardless of chromosome size.

Usage:
    python split_genome_chunks.py wheat
    python split_genome_chunks.py barley
    python split_genome_chunks.py all
"""

import os
import sys
import struct
import math
import gc
import twobitreader

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GENOME_DIR = os.path.join(BASE_DIR, "genomes")

TARGETS = {
    'wheat': {
        'src': 'Triticum_aestivum_IWGSC.2bit',
        'out_dir': 'Triticum_aestivum_IWGSC_split',
        'is_main': lambda name: len(name) == 2 and name[0].isdigit(),
        'scaffold_name': 'Un',
    },
    'barley': {
        'src': 'Hordeum_vulgare_MorexV3_pseudomolecules_assembly.2bit',
        'out_dir': 'Hordeum_vulgare_MorexV3_pseudomolecules_assembly_split',
        'is_main': lambda name: len(name) == 2 and name[0].isdigit() and name[1] == 'H',
        'scaffold_name': 'scaffolds',
    },
}

# ── Streaming 2bit writer ────────────────────────────────────────────────────
# Reads from twobitreader in 40 MB chunks so we never hold a full chromosome
# string in memory. Peak RAM ~50 MB per chromosome regardless of size.

_DNA_BITS = {'T':0,'t':0,'N':0,'n':0,'C':1,'c':1,'A':2,'a':2,'G':3,'g':3}

# 40M bases per chunk → 10 MB packed (multiple of 4 so byte-boundaries always align)
_CHUNK = 40_000_000


def _scan_n_blocks(seq_obj, seq_len):
    """Scan for N/n runs in streaming chunks. Returns (starts[], sizes[])."""
    starts, sizes = [], []
    in_n = False
    n_start = 0
    for cs in range(0, seq_len, _CHUNK):
        chunk = str(seq_obj[cs: cs + _CHUNK])
        for i, base in enumerate(chunk):
            if base in 'Nn':
                if not in_n:
                    n_start = cs + i
                    in_n = True
            else:
                if in_n:
                    starts.append(n_start)
                    sizes.append(cs + i - n_start)
                    in_n = False
        del chunk
    if in_n:
        starts.append(n_start)
        sizes.append(seq_len - n_start)
    return starts, sizes


def _pack_chunk(chunk):
    """Pack a DNA string to 2-bit bytes (4 bases per byte, MSB first)."""
    out = bytearray(math.ceil(len(chunk) / 4))
    for i, base in enumerate(chunk):
        out[i >> 2] |= _DNA_BITS.get(base, 0) << (6 - 2 * (i & 3))
    return bytes(out)


def write_2bit_streaming(out_path, reader, names):
    """
    Write a 2bit file for the given sequence names from reader.
    Two-pass streaming: first pass scans N-blocks per chunk,
    second pass packs and writes DNA per chunk.
    Peak RAM ~50 MB regardless of chromosome size.
    """
    # Pass 1: collect sequence lengths and N-block info
    meta = []
    for name in names:
        seq_obj = reader[name]
        seq_len = len(seq_obj)
        ns, nz = _scan_n_blocks(seq_obj, seq_len)
        meta.append((name, seq_len, ns, nz))
        gc.collect()

    # Calculate byte offsets for each sequence record
    header_size = 16
    index_size  = sum(1 + len(n.encode('ascii')) + 4 for n, *_ in meta)
    offsets = []
    cur = header_size + index_size
    for name, seq_len, ns, _ in meta:
        offsets.append(cur)
        cur += 4 + 4 + 4*len(ns) + 4*len(ns) + 4 + 4 + math.ceil(seq_len / 4)

    # Pass 2: write file
    with open(out_path, 'wb') as f:
        # Header
        f.write(struct.pack('<IIII', 0x1A412743, 0, len(names), 0))

        # Index
        for (name, *_), offset in zip(meta, offsets):
            nb = name.encode('ascii')
            f.write(struct.pack('B', len(nb)) + nb + struct.pack('<I', offset))

        # Sequence records
        for name, seq_len, ns, nz in meta:
            f.write(struct.pack('<II', seq_len, len(ns)))
            for s in ns: f.write(struct.pack('<I', s))
            for s in nz: f.write(struct.pack('<I', s))
            f.write(struct.pack('<II', 0, 0))  # maskBlockCount=0, reserved=0

            seq_obj = reader[name]
            for cs in range(0, seq_len, _CHUNK):
                chunk = str(seq_obj[cs: cs + _CHUNK])
                f.write(_pack_chunk(chunk))
                del chunk
            gc.collect()


# ── Splitting logic ──────────────────────────────────────────────────────────

def split_genome(key):
    cfg = TARGETS[key]
    src_path = os.path.join(GENOME_DIR, cfg['src'])
    out_dir  = os.path.join(GENOME_DIR, cfg['out_dir'])

    if not os.path.exists(src_path):
        print(f"ERROR: source file not found: {src_path}")
        return False

    os.makedirs(out_dir, exist_ok=True)

    reader    = twobitreader.TwoBitFile(src_path)
    all_names = list(reader.keys())
    print(f"\n{key.upper()}: {len(all_names)} sequences in {cfg['src']}")

    main_chroms   = [n for n in all_names if cfg['is_main'](n)]
    scaffold_seqs = [n for n in all_names if not cfg['is_main'](n)]

    print(f"  Main chromosomes ({len(main_chroms)}): {main_chroms}")
    print(f"  Scaffold sequences: {len(scaffold_seqs)}")

    # One 2bit file per main chromosome
    for chrom in main_chroms:
        out_path = os.path.join(out_dir, f"{chrom}.2bit")
        if os.path.exists(out_path):
            size_mb = os.path.getsize(out_path) / 1024 / 1024
            print(f"  [SKIP] {chrom}.2bit already exists ({size_mb:.1f} MB)")
            continue

        seq_len = len(reader[chrom])
        print(f"  [....] {chrom} ({seq_len/1e6:.0f} Mbp) ...", end='', flush=True)
        write_2bit_streaming(out_path, reader, [chrom])
        gc.collect()

        size_mb = os.path.getsize(out_path) / 1024 / 1024
        print(f" done ({size_mb:.1f} MB)")

    # Bundle all scaffold sequences into one file
    if scaffold_seqs:
        scaffold_file = cfg['scaffold_name'] + '.2bit'
        out_path = os.path.join(out_dir, scaffold_file)
        if os.path.exists(out_path):
            size_mb = os.path.getsize(out_path) / 1024 / 1024
            print(f"  [SKIP] {scaffold_file} already exists ({size_mb:.1f} MB)")
        else:
            print(f"  [....] {scaffold_file} ({len(scaffold_seqs)} scaffolds) ...", end='', flush=True)
            write_2bit_streaming(out_path, reader, scaffold_seqs)
            gc.collect()
            size_mb = os.path.getsize(out_path) / 1024 / 1024
            print(f" done ({size_mb:.1f} MB)")

    print(f"\n{key.upper()} split complete → {out_dir}")
    return True


if __name__ == '__main__':
    arg = sys.argv[1] if len(sys.argv) > 1 else 'all'
    keys = list(TARGETS.keys()) if arg == 'all' else [arg]
    for k in keys:
        if k not in TARGETS:
            print(f"Unknown target '{k}'. Choose from: {list(TARGETS.keys())} or 'all'")
            sys.exit(1)
        split_genome(k)
