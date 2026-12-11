"""
UCSC assembly + chromosome-name resolution for T-GUIDE.

Single source of truth for two things:
  1. Which UCSC assembly (db) a T-GUIDE genome maps to — a native UCSC db
     (hg38, mm39, sacCer3, …) or a GenArk accession (GCA_/GCF_…).
  2. How to translate our LOCAL (Ensembl-derived) chromosome names into the
     names UCSC actually expects, using UCSC's published chromAlias tables
     (cached on disk under data/chromalias/<db>.chromAlias.txt).

Background: our 2bit files come from Ensembl and name sequences like
`Chromosome` (bacteria), `1`/`Mt` (Arabidopsis), `II` (yeast). UCSC names the
SAME sequences differently — `chrII` (native dbs) or RefSeq accessions like
`NC_000913.3` (GenArk hubs). Feeding our names straight to UCSC made the
browser open empty. chromAlias maps between the two; this module applies it.

In every chromAlias file (native and GenArk) column 0 is the name UCSC wants;
the remaining columns are aliases (ensembl / genbank / refseq / ncbi). So we
map every column value -> column 0.
"""
import os
import threading
import urllib.request

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
CACHE_DIR = os.path.join(BASE_DIR, "data", "chromalias")

# Native UCSC assemblies (keyed by a substring of the T-GUIDE genome key).
NATIVE_UCSC = {
    'Homo_sapiens': 'hg38',
    'Mus_musculus': 'mm39',
    'Rattus_norvegicus': 'rn7',
    'Danio_rerio': 'danRer11',
    'Bos_taurus': 'bosTau9',          # our 2bit IS ARS-UCD1.2 (chr1=158,534,110) ✓
    'Sus_scrofa': 'susScr11',         # our 2bit is Sscrofa11.1 (chr1=274,330,532), NOT the
                                      # older susScr3/Sscrofa10.2 the filename implies
    'Drosophila_melanogaster': 'dm6',
    'Caenorhabditis_elegans': 'ce11',
    'Saccharomyces_cerevisiae': 'sacCer3',
}

# Exact UCSC db / GenArk accession pinned per genome (confirmed present on
# the UCSC GenArk hub list).
PINNED = {
    # The "Rat_rn6" 2bit is actually GRCr8 (chr1=270,518,180, JAXUCZ01/CM0703xx
    # scaffolds), NOT rn6/Rnor_6.0 — display on the GRCr8 GenArk hub.
    'Rat_rn6':                                          'GCA_036323735.1',
    'Oryza_sativa_japonica_IRGSP-1':                    'GCF_001433935.1',
    'Triticum_aestivum_IWGSC':                          'GCA_900519105.1',
    'Hordeum_vulgare_MorexV3_pseudomolecules_assembly': 'GCF_904849725.1',
    'Arabidopsis_thaliana_TAIR10':                      'GCF_000001735.4',
    'Zea_mays_Zm-B73-REFERENCE-NAM-5':                  'GCF_902167145.1',
    'Sorghum_bicolor_Sorghum_bicolor_NCBIv3':           'GCF_000003195.3',
    'Solanum_lycopersicum_SL4':                         'GCA_000188115.5',
    # 'Brassica_rapa_Brapa_1' is deliberately NOT pinned — see UCSC_UNAVAILABLE.
    # GCF_000309985.2 is CAAS_Brap_v3.01 (2020), not our Brapa_1.0 (2011);
    # the accessions differ by one digit but the assemblies are unrelated.
    'Vigna_radiata_Vradiata_ver6':                      'GCF_000741045.1',
    'Manihot_esculenta_M':                              'GCF_001659605.2',
    # Foxtail: GCF_005286985.1 is Setaria_viridis_v2.0, our build. Do NOT use
    # GCF_005286985.2 — that is v4.0, where chr1 is 242,269 bp shorter and the
    # browser silently opens the wrong locus. Verified 2026-10-25: lengths
    # match 9/9 and sequence matches base-for-base at chr1:2,461,
    # chr5:12,000,001 and chr9:30,000,001 (all three differ in v4.0).
    'Setaria_viridis_Setaria_viridis_v2':               'GCF_005286985.1',
    'Schizosaccharomyces_pombe':                        'GCF_000002945.2',
    'Magnaporthe_oryzae_MG8':                           'GCF_000002495.2',
    'Neurospora_crassa':                                'GCF_000182925.2',
    'Botrytis_cinerea':                                 'GCF_000143535.2',
    'Phytophthora_infestans_ASM14294v1':                'GCF_000142945.1',
    'Escherichia_coli_K12_ASM584v2':                    'GCF_000005845.2',
    'Bacillus_subtilis_168':                            'GCF_000009045.1',
}

# Genomes whose local 2bit build does NOT reconcile with any UCSC assembly
# (different version, or scaffold- vs chromosome-level). UCSC visualization is
# disabled for these. The messages are deliberately one short line — the full
# reasoning lives in the comments above each entry, not in the user's alert.
# Verified against UCSC's own chromAlias tables for every assembly here.
UCSC_UNAVAILABLE = {
    'Oryza_sativa_indica_ASM465v1':
        "UCSC does not host this Rice Indica assembly (ASM465v1).",
    'Solanum_tuberosum_SolTub_3':
        "UCSC's potato assembly does not match this build.",
    'Musa_acuminata_Musa_acuminata_v2':
        "UCSC hosts a different banana assembly (v1).",
    'Aspergillus_nidulans':
        "UCSC's A. nidulans assembly does not match this build.",
    'Candida_albicans':
        "UCSC's C. albicans assembly does not match this build.",
    'Fusarium_graminearum':
        "UCSC's F. graminearum assembly does not match this build.",
    # Our 2bit is Brapa_1.0 (GCA_000309985.1, A03=31,715,688), which UCSC does
    # not host. It had been pinned to GCF_000309985.2 = CAAS_Brap_v3.01, a 2020
    # reassembly where every chromosome differs by 1-8 Mbp (A09: 37.1 vs 45.2).
    # chromAlias still mapped A01->chrA1, so the browser opened and silently
    # showed the wrong locus: the FLC guide TTGATGTCGGAGATTTGTCCAGGTG at
    # A03:1,764,943 reads TGAGTGTTAAATTTTTTAAGAAAAA in v3.01.
    'Brassica_rapa_Brapa_1':
        "UCSC does not host this B. rapa build (Brapa_1.0).",
    # Green foxtail was here until 2026-10-25, disabled because it had been
    # pinned to v4.0. It is now pinned to GCF_005286985.1 (v2.0) in PINNED,
    # verified against our 2bit — see the comment there.
}
_UNAVAIL_SUFFIX = " Guide and off-target results are unaffected."

# Organelle name variants to try (our-name-lowercased -> candidate aliases).
ORGANELLE = {
    'mt': ['mt', 'mito', 'm', 'chrm'],
    'pt': ['pt', 'pltd', 'cp', 'chrpt'],
}

_alias_cache = {}                      # db -> (alias_map, primaries)
_alias_lock = threading.Lock()


def resolve_db(genome_key):
    """Return the UCSC db / GenArk accession for a genome, or None.

    Covers all 36 genome 2bit files explicitly (native dbs + pinned GenArk
    accessions). Genomes that reach neither map are either listed in
    UCSC_UNAVAILABLE or simply have no UCSC equivalent.
    """
    for prefix, db in NATIVE_UCSC.items():
        if prefix in genome_key:
            return db
    return PINNED.get(genome_key)


def unavailable_reason(genome_key):
    """Full user-facing message if UCSC is disabled for this genome, else None."""
    msg = UCSC_UNAVAILABLE.get(genome_key)
    return (msg + _UNAVAIL_SUFFIX) if msg else None


def _alias_url(db):
    if db.startswith(('GCA_', 'GCF_')):
        pre, digits = db.split('_')
        d = digits.split('.')[0]
        parts = '/'.join([d[0:3], d[3:6], d[6:9]])
        return f"https://hgdownload.soe.ucsc.edu/hubs/{pre}/{parts}/{db}/{db}.chromAlias.txt"
    return f"https://hgdownload.soe.ucsc.edu/goldenPath/{db}/bigZips/{db}.chromAlias.txt"


def _load_alias(db):
    """Return (alias_map, primaries) for a db, loading from cache or UCSC.

    alias_map: lower-cased alias/name -> UCSC primary name (column 0).
    primaries: list of all column-0 names (used for the single-sequence
               bacteria fallback).
    """
    with _alias_lock:
        if db in _alias_cache:
            return _alias_cache[db]

    cache = os.path.join(CACHE_DIR, f"{db}.chromAlias.txt")
    if not (os.path.exists(cache) and os.path.getsize(cache) > 0):
        try:
            os.makedirs(CACHE_DIR, exist_ok=True)
            req = urllib.request.Request(_alias_url(db), headers={'User-Agent': 'tguide'})
            data = urllib.request.urlopen(req, timeout=20).read()
            with open(cache, 'wb') as fh:
                fh.write(data)
        except Exception:
            result = ({}, [])
            with _alias_lock:
                _alias_cache[db] = result
            return result

    amap, primaries = {}, []
    try:
        with open(cache) as fh:
            for line in fh:
                line = line.rstrip('\n')
                if not line or line.startswith('#'):
                    continue
                cols = line.split('\t')
                primary = cols[0]
                primaries.append(primary)
                for c in cols:
                    if c:
                        amap.setdefault(c.lower(), primary)
    except Exception:
        amap, primaries = {}, []

    result = (amap, primaries)
    with _alias_lock:
        _alias_cache[db] = result
    return result


def resolve_chrom(db, our_chrom):
    """Translate our local chromosome name to the name UCSC's `db` expects.

    Returns the UCSC sequence name, or None if it can't be resolved.
    """
    if not db or not our_chrom:
        return None
    amap, primaries = _load_alias(db)

    o = str(our_chrom).strip()
    ol = o.lower()
    cands = [ol]
    cands.append(ol[3:] if ol.startswith('chr') else 'chr' + ol)
    cands += ORGANELLE.get(ol, [])
    for c in cands:
        if c in amap:
            return amap[c]

    # Single-sequence assembly (e.g. bacteria): our lone sequence must be it.
    if len(primaries) == 1:
        return primaries[0]

    # Native UCSC db whose alias file failed to load at runtime — fall back to
    # the historical chr-prefix heuristic so vertebrates keep working offline.
    if not amap and not db.startswith(('GCA_', 'GCF_')):
        return o if ol.startswith('chr') else 'chr' + o

    return None
