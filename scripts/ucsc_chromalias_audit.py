#!/usr/bin/env python3
"""
UCSC chromAlias audit for T-GUIDE.

For every genome in config.GENOMES:
  1. Resolve the UCSC assembly db (native db like hg38, or a GenArk
     accession GCA_/GCF_).
  2. Download + cache UCSC's chromAlias table for that assembly.
  3. Read the chromosome names from our LOCAL 2bit file.
  4. Report how many of our local names resolve to a UCSC sequence name
     via the alias table (with normalisation + fallbacks).

This is READ-ONLY (apart from caching alias files under data/chromalias/).
It produces the coverage table that tells us which genomes will render
correctly in UCSC once translation is wired in, and which have a wrong
pinned accession / a genuinely different assembly build.

Run:  env/bin/python scripts/ucsc_chromalias_audit.py
"""
import os, sys, urllib.request

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, BASE)
import config  # noqa: E402

try:
    from twobitreader import TwoBitFile
except Exception as e:
    print("ERROR: twobitreader not importable:", e)
    sys.exit(1)

CACHE_DIR = os.path.join(BASE, "data", "chromalias")
os.makedirs(CACHE_DIR, exist_ok=True)

# --- db resolution (copied from ucsc_browser.js; will move to ucsc_map.py) ---
NATIVE_UCSC = {
    'Homo_sapiens': 'hg38', 'Mus_musculus': 'mm39', 'Rattus_norvegicus': 'rn7',
    'Danio_rerio': 'danRer11', 'Bos_taurus': 'bosTau9', 'Sus_scrofa': 'susScr3',
    'Drosophila_melanogaster': 'dm6', 'Caenorhabditis_elegans': 'ce11',
    'Saccharomyces_cerevisiae': 'sacCer3',
}
PINNED = {
    'Rat_rn6': 'rn6',
    'Oryza_sativa_japonica_IRGSP-1': 'GCF_001433935.1',
    'Triticum_aestivum_IWGSC': 'GCA_900519105.1',
    'Hordeum_vulgare_MorexV3_pseudomolecules_assembly': 'GCF_904849725.1',
    'Arabidopsis_thaliana_TAIR10': 'GCF_000001735.4',
    'Zea_mays_Zm-B73-REFERENCE-NAM-5': 'GCF_902167145.1',
    'Sorghum_bicolor_Sorghum_bicolor_NCBIv3': 'GCF_000003195.3',
    'Solanum_lycopersicum_SL3': 'GCF_000188115.4',
    'Solanum_tuberosum_SolTub_3': 'GCF_000226075.1',
    'Brassica_rapa_Brapa_1': 'GCF_000309985.2',
    'Vigna_radiata_Vradiata_ver6': 'GCF_000741045.1',
    'Musa_acuminata_Musa_acuminata_v2': 'GCF_000313855.2',
    'Manihot_esculenta_M': 'GCF_001659605.2',
    'Setaria_viridis_Setaria_viridis_v2': 'GCF_005286985.2',
    'Schizosaccharomyces_pombe': 'GCF_000002945.2',
    'Magnaporthe_oryzae_MG8': 'GCF_000002495.2',
    'Aspergillus_nidulans': 'GCF_000149205.2',
    'Candida_albicans': 'GCF_000182965.3',
    'Neurospora_crassa': 'GCF_000182925.2',
    'Fusarium_graminearum': 'GCF_000240135.3',
    'Botrytis_cinerea': 'GCF_000143535.2',
    'Phytophthora_infestans_ASM14294v1': 'GCF_000142945.1',
    'Escherichia_coli_K12_ASM584v2': 'GCF_000005845.2',
    'Bacillus_subtilis_168': 'GCF_000009045.1',
}


def resolve_db(genome_key):
    for prefix, db in NATIVE_UCSC.items():
        if prefix in genome_key:
            return db
    return PINNED.get(genome_key)


def genark_alias_url(acc):
    # GCF_000005845.2 -> GCF/000/005/845/GCF_000005845.2/GCF_000005845.2.chromAlias.txt
    pre, digits = acc.split('_')
    d = digits.split('.')[0]
    parts = '/'.join([d[0:3], d[3:6], d[6:9]])
    base = f"https://hgdownload.soe.ucsc.edu/hubs/{pre}/{parts}/{acc}"
    return f"{base}/{acc}.chromAlias.txt"


def native_alias_url(db):
    return f"https://hgdownload.soe.ucsc.edu/goldenPath/{db}/bigZips/{db}.chromAlias.txt"


def fetch_alias(db):
    """Return path to cached chromAlias file, downloading if needed. None on failure."""
    cache = os.path.join(CACHE_DIR, f"{db}.chromAlias.txt")
    if os.path.exists(cache) and os.path.getsize(cache) > 0:
        return cache
    url = genark_alias_url(db) if db.startswith(('GCA_', 'GCF_')) else native_alias_url(db)
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'tguide-audit'})
        data = urllib.request.urlopen(req, timeout=30).read()
        with open(cache, 'wb') as fh:
            fh.write(data)
        return cache
    except Exception as e:
        print(f"    [alias fetch FAILED] {url} :: {e}")
        return None


def load_alias(path):
    """Parse chromAlias.txt -> (alias_lower -> primary_name). Primary = first column."""
    amap = {}
    primaries = []
    with open(path) as fh:
        for line in fh:
            line = line.rstrip('\n')
            if not line or line.startswith('#'):
                continue
            cols = line.split('\t')
            primary = cols[0]
            primaries.append(primary)
            for c in cols:
                if c:
                    amap[c.lower()] = primary
    return amap, primaries


# organelle name normalisation our-name -> common alias forms to try
ORGANELLE = {
    'mt': ['mt', 'mito', 'chrm', 'm'],
    'pt': ['pt', 'pltd', 'chrpt', 'cp'],
}


def resolve_chrom(our, amap, primaries):
    cand = []
    o = our.strip()
    cand.append(o.lower())
    if o.lower().startswith('chr'):
        cand.append(o[3:].lower())
    else:
        cand.append(('chr' + o).lower())
    cand += ORGANELLE.get(o.lower(), [])
    for c in cand:
        if c in amap:
            return amap[c]
    # single-sequence assembly (bacteria): our one seq must be the one primary
    if len(primaries) == 1:
        return primaries[0]
    return None


def local_names(genome_key, cfg):
    f = os.path.join(config.GENOME_DIR, cfg['file'])
    if not os.path.exists(f):
        return None
    try:
        return list(TwoBitFile(f).keys())
    except Exception as e:
        print(f"    [2bit read FAILED] {f} :: {e}")
        return None


def main():
    rows = []
    for gk, cfg in config.GENOMES.items():
        db = resolve_db(gk)
        names = local_names(gk, cfg)
        if not db:
            rows.append((gk, '(no db)', '-', '-', 'NO UCSC DB'))
            continue
        if names is None:
            rows.append((gk, db, '-', '-', 'NO LOCAL 2BIT'))
            continue
        apath = fetch_alias(db)
        if not apath:
            rows.append((gk, db, str(len(names)), '0', 'NO ALIAS FILE'))
            continue
        amap, primaries = load_alias(apath)
        resolved, unresolved = 0, []
        for n in names:
            if resolve_chrom(n, amap, primaries):
                resolved += 1
            else:
                unresolved.append(n)
        status = 'OK' if not unresolved else f'{len(unresolved)} UNRESOLVED'
        rows.append((gk, db, str(len(names)), str(resolved), status))
        if unresolved:
            print(f"  [{gk}] unresolved local names (sample): {unresolved[:8]}")

    print("\n" + "=" * 100)
    print(f"{'GENOME':<48}{'UCSC DB':<18}{'#LOCAL':>7}{'#OK':>6}  STATUS")
    print("-" * 100)
    for gk, db, nloc, nok, status in rows:
        print(f"{gk:<48}{db:<18}{nloc:>7}{nok:>6}  {status}")
    print("=" * 100)


if __name__ == '__main__':
    main()
