"""
Configuration file for Cas-OFFinder integration and Ensembl API
"""
import os

# Get the directory where this config file is located
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# ============================================================
# CAS-OFFINDER CONFIGURATION
# ============================================================

def find_cas_offinder():
    import shutil
    
    # 1. Check local environment first (Relative to BASE_DIR)
    local_env_bin = os.path.join(BASE_DIR, "env", "bin", "cas-offinder")
    if os.path.exists(local_env_bin):
        return local_env_bin

    # 2. Check if we are in a Conda environment
    if "CONDA_PREFIX" in os.environ:
        conda_bin = os.path.join(os.environ["CONDA_PREFIX"], "bin", "cas-offinder")
        if os.path.exists(conda_bin):
            return conda_bin

    # 2. Check system PATH
    path = shutil.which("cas-offinder")
    if path:
        return path
    
    # 3. Check common locations (Fallback)
    common_paths = [
        "/usr/local/bin/cas-offinder",
        "/usr/bin/cas-offinder",
        os.path.join(os.path.expanduser("~"), "miniforge3/bin/cas-offinder"),
        os.path.join(os.path.expanduser("~"), "miniconda3/bin/cas-offinder"),
        os.path.join(os.path.expanduser("~"), "anaconda3/bin/cas-offinder")
    ]
    for p in common_paths:
        if os.path.exists(p):
            return p
            
    # Default fallback (relies on PATH being set correctly later)
    return "cas-offinder"

# Set the path dynamically
CAS_OFFINDER_PATH = find_cas_offinder()

# ============================================================
# GENOME CONFIGURATION
# ============================================================

# Supported Genomes Configuration
# Keys match the 2bit filenames without extension for simplicity in frontend
GENOMES = {
    'Homo_sapiens_GRCh38': {
        'name': 'Human (Homo sapiens)',
        'file': 'Homo_sapiens_GRCh38.2bit',
        'ensembl': 'homo_sapiens',
        'chr_prefix': 'chr',
    },
    'Mus_musculus_GRCm39': {
        'name': 'Mouse (Mus musculus)',
        'file': 'Mus_musculus_GRCm39.2bit',
        'ensembl': 'mus_musculus',
        'chr_prefix': 'chr',
    },
    'Danio_rerio_GRCz11': {
        'name': 'Zebrafish (Danio rerio)',
        'file': 'Danio_rerio_GRCz11.2bit',
        'ensembl': 'danio_rerio',
        'chr_prefix': 'chr'
    },
    'Drosophila_melanogaster_BDGP6': {
        'name': 'Drosophila (Drosophila melanogaster)',
        'file': 'Drosophila_melanogaster_BDGP6.2bit',
        'ensembl': 'drosophila_melanogaster',
        'chr_prefix': 'chr'
    },
    'Arabidopsis_thaliana_TAIR10': {
        'name': 'Arabidopsis (Arabidopsis thaliana)',
        'file': 'Arabidopsis_thaliana_TAIR10.2bit',
        'ensembl': 'arabidopsis_thaliana',
        'chr_prefix': '' # Plants often don't use chr prefix
    },
    'Oryza_sativa_japonica_IRGSP-1': {
        'name': 'Rice Japonica (Oryza sativa)',
        'file': 'Oryza_sativa_japonica_IRGSP-1.2bit',
        'ensembl': 'oryza_sativa',
        'chr_prefix': ''
    },
    'Oryza_sativa_indica_ASM465v1': {
        'name': 'Rice Indica (Oryza sativa)',
        'file': 'Oryza_sativa_indica_ASM465v1.2bit',
        'ensembl': 'oryza_sativa_indica', # Check specific ensembl name
        'chr_prefix': ''
    },
    'Zea_mays_Zm-B73-REFERENCE-NAM-5': {
        'name': 'Corn/Maize (Zea mays)',
        'file': 'Zea_mays_Zm-B73-REFERENCE-NAM-5.2bit',
        'ensembl': 'zea_mays',
        'chr_prefix': '',
    },
    'Triticum_aestivum_IWGSC': {
        'name': 'Wheat (Triticum aestivum)',
        'file': 'Triticum_aestivum_IWGSC.2bit',
        'ensembl': 'triticum_aestivum',
        'chr_prefix': '',
    },
    'Sorghum_bicolor_Sorghum_bicolor_NCBIv3': {
        'name': 'Sorghum (Sorghum bicolor)',
        'file': 'Sorghum_bicolor_Sorghum_bicolor_NCBIv3.2bit',
        'ensembl': 'sorghum_bicolor',
        'chr_prefix': ''
    },
    'Hordeum_vulgare_MorexV3_pseudomolecules_assembly': {
        'name': 'Barley (Hordeum vulgare)',
        'file': 'Hordeum_vulgare_MorexV3_pseudomolecules_assembly.2bit',
        'ensembl': 'hordeum_vulgare',
        'chr_prefix': '',
    },
    'Solanum_lycopersicum_SL4': {
        'name': 'Tomato (Solanum lycopersicum)',
        'file': 'Solanum_lycopersicum_SL4.2bit',
        'ensembl': 'solanum_lycopersicum_gca000188115v5cm',
        'chr_prefix': ''
    },
    'Solanum_tuberosum_SolTub_3': {
        'name': 'Potato (Solanum tuberosum)',
        'file': 'Solanum_tuberosum_SolTub_3.2bit',
        'ensembl': 'solanum_tuberosum',
        'chr_prefix': ''
    },
    'Brassica_rapa_Brapa_1': {
        'name': 'Field Mustard (Brassica rapa)',
        'file': 'Brassica_rapa_Brapa_1.2bit',
        'ensembl': 'brassica_rapa',
        'chr_prefix': ''
    },
    'Vigna_radiata_Vradiata_ver6': {
        'name': 'Mung Bean (Vigna radiata)',
        'file': 'Vigna_radiata_Vradiata_ver6.2bit',
        'ensembl': 'vigna_radiata',
        'chr_prefix': ''
    },
    'Setaria_viridis_Setaria_viridis_v2': {
        'name': 'Green Foxtail (Setaria viridis)',
        'file': 'Setaria_viridis_Setaria_viridis_v2.2bit',
        'ensembl': 'setaria_viridis', # Check availability
        'chr_prefix': ''
    },
    'Musa_acuminata_Musa_acuminata_v2': {
        'name': 'Banana (Musa acuminata)',
        'file': 'Musa_acuminata_Musa_acuminata_v2.2bit',
        'ensembl': 'musa_acuminata',
        'chr_prefix': ''
    },
    'Manihot_esculenta_M': {
        'name': 'Cassava (Manihot esculenta)',
        'file': 'Manihot_esculenta_M.2bit',
        'ensembl': 'manihot_esculenta',
        'chr_prefix': ''
    },
    'Saccharomyces_cerevisiae_R64-1-1': {
        'name': 'Yeast (Saccharomyces cerevisiae)',
        'file': 'Saccharomyces_cerevisiae_R64-1-1.2bit',
        'ensembl': 'saccharomyces_cerevisiae',
        'chr_prefix': ''
    },
    'Schizosaccharomyces_pombe': {
        'name': 'Fission Yeast (Schizosaccharomyces pombe)',
        'file': 'Schizosaccharomyces_pombe.2bit',
        'ensembl': 'schizosaccharomyces_pombe',
        'chr_prefix': ''
    },
    'Magnaporthe_oryzae_MG8': {
        'name': 'Rice Blast Fungus (Pyricularia oryzae)',
        'file': 'Magnaporthe_oryzae_MG8.2bit',
        # Ensembl Fungi removed MG8 (strain 70-15) and reused the name
        # `pyricularia_oryzae` for BR32, a wheat-blast isolate on a different
        # assembly. Deliberately None so the gene-list scripts cannot refill
        # this genome's CSV with BR32 coordinates; the MG8 gene list is built
        # from the release-50 GFF3 instead of from Ensembl's current data.
        'ensembl': None,
        'chr_prefix': ''
    },
    'Aspergillus_nidulans': {
        'name': 'Aspergillus nidulans',
        'file': 'Aspergillus_nidulans.2bit',
        'ensembl': 'aspergillus_nidulans',
        'chr_prefix': ''
    },
    'Candida_albicans': {
        'name': 'Candida albicans',
        'file': 'Candida_albicans.2bit',
        'ensembl': 'candida_albicans',
        'chr_prefix': ''
    },
    'Neurospora_crassa': {
        'name': 'Neurospora crassa',
        'file': 'Neurospora_crassa.2bit',
        'ensembl': 'neurospora_crassa',
        'chr_prefix': ''
    },
    'Fusarium_graminearum': {
        'name': 'Fusarium graminearum',
        'file': 'Fusarium_graminearum.2bit',
        'ensembl': 'fusarium_graminearum',
        'chr_prefix': ''
    },
    'Botrytis_cinerea': {
        'name': 'Botrytis cinerea',
        'file': 'Botrytis_cinerea.2bit',
        'ensembl': 'botrytis_cinerea',
        'chr_prefix': ''
    },
    'Phytophthora_infestans_ASM14294v1': {
        'name': 'Potato Blight (Phytophthora infestans)',
        'file': 'Phytophthora_infestans_ASM14294v1.2bit',
        'ensembl': 'phytophthora_infestans',
        'chr_prefix': ''
    },
    'Escherichia_coli_K12_ASM584v2': {
        'name': 'E. coli K12',
        'file': 'Escherichia_coli_K12_ASM584v2.2bit',
        'ensembl': 'escherichia_coli_str_k_12_substr_mg1655_gca_000005845',
        'chr_prefix': ''
    },
    'Bacillus_subtilis_168': {
        'name': 'Bacillus subtilis',
        'file': 'Bacillus_subtilis_168.2bit',
        'ensembl': 'bacillus_subtilis_subsp_subtilis_str_168_gca_000009045',
        'chr_prefix': ''
    },
    'Rat_rn6': {
        # NOTE: key/filename say "rn6" but the actual 2bit content is GRCr8
        # (chr1=270,518,180). Verified by fingerprinting. Filename kept for
        # saved-job link stability; display name reflects the true assembly.
        'name': 'Rat (Rattus norvegicus) — GRCr8',
        'file': 'Rat_rn6.2bit',
        'ensembl': 'rattus_norvegicus',
        'chr_prefix': '',
    },
    'Bos_taurus_bosTau9': {
        'name': 'Cow (Bos taurus)',
        'file': 'Bos_taurus_bosTau9.2bit',
        'ensembl': 'bos_taurus',
        'chr_prefix': '',
    },
    'Sus_scrofa_susScr3': {
        # NOTE: key/filename say "susScr3" but the actual 2bit content is
        # Sscrofa11.1 / susScr11 (chr1=274,330,532). Verified by fingerprinting.
        # Filename kept for saved-job link stability; display name is the truth.
        'name': 'Pig (Sus scrofa) — Sscrofa11.1',
        'file': 'Sus_scrofa_susScr3.2bit',
        'ensembl': 'sus_scrofa',
        'chr_prefix': '',
    },
    'Caenorhabditis_elegans_ce11': {
        'name': 'C. elegans (Caenorhabditis elegans)',
        'file': 'Caenorhabditis_elegans_ce11.2bit',
        'ensembl': 'caenorhabditis_elegans',
        'chr_prefix': ''
    }
}

# Default genome
DEFAULT_GENOME = 'Homo_sapiens_GRCh38'

# ── FASTA genomes are converted on first use ─────────────────────────────────
# Sequence lookup, primer design and the pasted-sequence locator all read the
# packed .2bit stream directly, which is what keeps them fast, so .2bit is the
# format the tool works in. You do not have to produce it yourself: drop a
# FASTA in genomes/ named after the genome's `file` entry (my_genome.fa,
# .fa.gz, .fasta, .fna, ... ) and it is converted once, here, on the first
# start that finds it. Conversion is pure Python and needs no external tools.
_FASTA_EXTS = ('.fa', '.fa.gz', '.fasta', '.fasta.gz', '.fna', '.fna.gz',
               '.fas', '.fas.gz', '.ffn', '.ffn.gz')


def _find_fasta_for(twobit_path):
    """A FASTA sitting next to, and named like, this missing .2bit."""
    stem = twobit_path[:-5] if twobit_path.endswith('.2bit') else twobit_path
    for ext in _FASTA_EXTS:
        for cand in (stem + ext, stem + ext.upper()):
            if os.path.isfile(cand):
                return cand
    return None


def _convert_fasta(fasta_path, twobit_path):
    """Build the .2bit with the bundled converter. False if it could not."""
    converter = os.path.join(BASE_DIR, 'fasta_to_2bit.py')
    if not os.path.isfile(converter):
        print(f"  cannot convert {os.path.basename(fasta_path)}: "
              f"fasta_to_2bit.py is missing")
        return False
    print(f"  converting {os.path.basename(fasta_path)} -> "
          f"{os.path.basename(twobit_path)} (one time; large genomes take a while)")
    try:
        import importlib.util
        spec = importlib.util.spec_from_file_location('_f2b', converter)
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        mod.main(fasta_path, twobit_path)
    except Exception as e:
        print(f"  conversion failed: {e}")
        if os.path.isfile(twobit_path):
            try:
                os.remove(twobit_path)        # never leave a half-written .2bit
            except OSError:
                pass
        return False
    return os.path.isfile(twobit_path)


# Resolve absolute paths and verify
GENOME_DIR = os.path.join(BASE_DIR, "genomes") # Plural 'genomes' folder
for key, data in GENOMES.items():
    data['path'] = os.path.join(GENOME_DIR, data['file'])

    # Two ways a FASTA can turn up, both handled the same way: converted once
    # to a sibling .2bit, which is then what the tool reads.
    #   a) 'file' names the .2bit and the FASTA sits beside it
    #   b) 'file' names the FASTA itself
    if data['path'].lower().endswith(_FASTA_EXTS):
        _stem = data['path']
        for _ext in _FASTA_EXTS:
            if _stem.lower().endswith(_ext):
                _stem = _stem[:-len(_ext)]
                break
        _target = _stem + '.2bit'
        if os.path.isfile(_target) or (os.path.isfile(data['path'])
                                       and _convert_fasta(data['path'], _target)):
            data['file'] = os.path.basename(_target)
            data['path'] = _target
    elif not os.path.exists(data['path']):
        _fasta = _find_fasta_for(data['path'])
        if _fasta:
            _convert_fasta(_fasta, data['path'])

    if not os.path.exists(data['path']):
        print(f"WARNING: Genome file for {key} not found at {data['path']}")

# ============================================================
# ANALYSIS PARAMETERS
# ============================================================

# The off-target mismatch limit is set where the search is launched
# (backend.py), not here: it is 5, which is what the published results use.
# Two settings named DEFAULT_MAX_MISMATCHES / MAX_ALLOWED_MISMATCHES used to
# sit here and were read by nothing, so they have been removed rather than
# left to contradict the code.

# ============================================================
# SERVER CONFIGURATION
# ============================================================

# Backend API port
# Port the server listens on. Override with the PORT environment variable:
#   PORT=8000 python backend.py
BACKEND_PORT = int(os.environ.get('PORT', 5010))

# Enable CORS (needed for local development)
ENABLE_CORS = True

# Origins allowed to call the API cross-site. The front end is served from the
# same origin as the API, so same-origin requests never need these headers —
# this list only governs *other* sites calling us. It was previously wide open
# (any website could drive the API from a visitor's browser and queue jobs).
# Add an entry here if the tool is ever served from a new hostname.
# Defaults cover local use only. For a public deployment add your own origins
# with TGUIDE_CORS_ORIGINS, comma-separated, e.g.
#   TGUIDE_CORS_ORIGINS="https://guides.example.org,http://guides.example.org"
_PORT = os.environ.get("PORT", str(BACKEND_PORT))
CORS_ORIGINS = [o.strip() for o in os.environ.get("TGUIDE_CORS_ORIGINS", "").split(",") if o.strip()] or [
    f"http://localhost:{_PORT}",
    f"http://127.0.0.1:{_PORT}",
]

# Largest request body accepted, in MB. Submissions are the big ones and the
# largest real input.json on disk is 63 KB, so this is ~250x headroom; it only
# exists to stop an unbounded POST filling the disk.
MAX_UPLOAD_MB = 16

# Debug mode
DEBUG_MODE = False

# ============================================================
# PERFORMANCE SETTINGS
# ============================================================

# Use CPU or GPU for Cas-OFFinder
# "C" for CPU, "G" for GPU (requires OpenCL)
# "C0" usually refers to the first CPU device found by OpenCL
COMPUTE_DEVICE = "C0"

# Timeout for cas-offinder execution (seconds)
OFFINDER_TIMEOUT = 900  # 15 minutes for large batches

# Maximum off-targets to return per guide (prevents browser crashes)
MAX_OFFTARGETS_PER_GUIDE = 1000  # Off-targets listed per guide (fewest mismatches first); counts are always genome-wide totals

# For backward compatibility, set default genome paths
DEFAULT_GENOME_CONFIG = GENOMES.get(DEFAULT_GENOME, {})

print(f"Configuration loaded:")
print(f"  Default genome: {DEFAULT_GENOME} ({DEFAULT_GENOME_CONFIG.get('name', 'Unknown')})")
print(f"  Available genomes: {len(GENOMES)}")
print(f"  Cas-OFFinder: {CAS_OFFINDER_PATH}")
# Common and scientific name per genome, for page headers. Generated from
# data/GENOME_METADATA.csv, joined on the .2bit filename; mirrors
# GENOME_SPECIES in static/js/script.js so both pages word it identically.
GENOME_SPECIES = {
    'Homo_sapiens_GRCh38':                              ('Human', 'Homo sapiens'),
    'Mus_musculus_GRCm39':                              ('Mouse', 'Mus musculus'),
    'Danio_rerio_GRCz11':                               ('Zebrafish', 'Danio rerio'),
    'Drosophila_melanogaster_BDGP6':                    ('Fruit Fly', 'Drosophila melanogaster'),
    'Arabidopsis_thaliana_TAIR10':                      ('Thale Cress', 'Arabidopsis thaliana'),
    'Oryza_sativa_japonica_IRGSP-1':                    ('Rice', 'Oryza sativa Japonica'),
    'Oryza_sativa_indica_ASM465v1':                     ('Rice Indica', 'Oryza sativa Indica'),
    'Zea_mays_Zm-B73-REFERENCE-NAM-5':                  ('Corn/Maize', 'Zea mays'),
    'Triticum_aestivum_IWGSC':                          ('Bread Wheat', 'Triticum aestivum'),
    'Sorghum_bicolor_Sorghum_bicolor_NCBIv3':           ('Sorghum', 'Sorghum bicolor'),
    'Hordeum_vulgare_MorexV3_pseudomolecules_assembly': ('Barley', 'Hordeum vulgare'),
    'Solanum_lycopersicum_SL4':                         ('Tomato', 'Solanum lycopersicum'),
    'Solanum_tuberosum_SolTub_3':                       ('Potato', 'Solanum tuberosum'),
    'Brassica_rapa_Brapa_1':                            ('Field Mustard', 'Brassica rapa'),
    'Vigna_radiata_Vradiata_ver6':                      ('Mung Bean', 'Vigna radiata'),
    'Setaria_viridis_Setaria_viridis_v2':               ('Green Foxtail', 'Setaria viridis'),
    'Musa_acuminata_Musa_acuminata_v2':                 ('Banana', 'Musa acuminata'),
    'Manihot_esculenta_M':                              ('Cassava', 'Manihot esculenta'),
    'Saccharomyces_cerevisiae_R64-1-1':                 ("Baker's Yeast", 'Saccharomyces cerevisiae'),
    'Schizosaccharomyces_pombe':                        ('Fission Yeast', 'Schizosaccharomyces pombe'),
    'Magnaporthe_oryzae_MG8':                           ('Rice Blast', 'Pyricularia oryzae'),
    'Aspergillus_nidulans':                             ('A. nidulans', 'Aspergillus nidulans'),
    'Candida_albicans':                                 ('Candida', 'Candida albicans'),
    'Neurospora_crassa':                                ('Red Bread Mold', 'Neurospora crassa'),
    'Fusarium_graminearum':                             ('Wheat Scab Fungus', 'Fusarium graminearum'),
    'Botrytis_cinerea':                                 ('Gray Mold', 'Botrytis cinerea'),
    'Phytophthora_infestans_ASM14294v1':                ('Potato Late Blight', 'Phytophthora infestans'),
    'Escherichia_coli_K12_ASM584v2':                    ('E. coli', 'Escherichia coli K12 MG1655'),
    'Bacillus_subtilis_168':                            ('Bacillus', 'Bacillus subtilis 168'),
    'Rat_rn6':                                          ('Rat', 'Rattus norvegicus'),
    'Bos_taurus_bosTau9':                               ('Cow', 'Bos taurus'),
    'Sus_scrofa_susScr3':                               ('Pig', 'Sus scrofa'),
    'Caenorhabditis_elegans_ce11':                      ('Roundworm', 'Caenorhabditis elegans'),
}
