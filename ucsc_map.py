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
    'Bos_taurus': 'bosTau9',          # our 2bit IS ARS-UCD1.2 (chr1=158,534,110)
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
    'Solanum_lycopersicum_SL3':                         'GCF_000188115.4',
    'Brassica_rapa_Brapa_1':                            'GCF_000309985.2',
    'Vigna_radiata_Vradiata_ver6':                      'GCF_000741045.1',
    'Manihot_esculenta_M':                              'GCF_001659605.2',
    'Setaria_viridis_Setaria_viridis_v2':               'GCF_005286985.2',
    'Schizosaccharomyces_pombe':                        'GCF_000002945.2',
    'Magnaporthe_oryzae_MG8':                           'GCF_000002495.2',
    'Neurospora_crassa':                                'GCF_000182925.2',
    'Botrytis_cinerea':                                 'GCF_000143535.2',
    'Phytophthora_infestans_ASM14294v1':                'GCF_000142945.1',
    'Escherichia_coli_K12_ASM584v2':                    'GCF_000005845.2',
    'Bacillus_subtilis_168':                            'GCF_000009045.1',
    # Extra genomes (present as 2bit files / GENOME_METADATA.csv but not in
    # config.GENOMES). Soybean's chromosomes resolve cleanly on this GenArk hub.
    'Glycine_max_Glycine_max_v2':                       'GCF_000004515.5',
}

# Genomes whose local 2bit build does NOT reconcile with any UCSC assembly
# (different version, or scaffold- vs chromosome-level). UCSC visualization is
# disabled for these with an explanatory message; guide/off-target results
# are unaffected. See scripts/ucsc_chromalias_audit.py for the evidence.
UCSC_UNAVAILABLE = {
    'Oryza_sativa_indica_ASM465v1':
        "The Rice Indica assembly (ASM465v1) is not in the UCSC Genome Browser.",
    'Solanum_tuberosum_SolTub_3':
        "UCSC's potato assembly is scaffold-level and doesn't line up with this "
        "chromosome-level build, so guide positions can't be mapped reliably.",
    'Musa_acuminata_Musa_acuminata_v2':
        "UCSC hosts an older banana assembly (v1) that doesn't match this v2 build.",
    'Aspergillus_nidulans':
        "UCSC's A. nidulans assembly is scaffold-level and doesn't match this "
        "chromosome-level build.",
    'Candida_albicans':
        "This C. albicans assembly can't be matched to UCSC's naming reliably yet.",
    'Fusarium_graminearum':
        "This F. graminearum assembly can't be matched to UCSC's naming reliably yet.",
    'Brassica_napus_AST_PRJEB5043_v1':
        "UCSC's B. napus assembly uses different sequence names than this "
        "AST_PRJEB5043_v1 build, so guide positions can't be mapped reliably.",
    # The "galGal6" 2bit is actually GRCg7b (chr1=196,449,156, not galGal6's
    # 197,608,386). UCSC doesn't host GRCg7b, and displaying on galGal6 would
    # put guides at wrong coordinates — so disable rather than mislead.
    'Gallus_gallus_galGal6':
        "This chicken build (GRCg7b) isn't available in the UCSC Genome Browser, "
        "and UCSC's galGal6 is a different assembly with different coordinates.",
}
_UNAVAIL_SUFFIX = (" Guide design and off-target results are fully valid — only "
                   "the UCSC browser view is unavailable for this genome.")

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
