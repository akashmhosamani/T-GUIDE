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
        'chr_prefix': 'chr'
    },
    'Mus_musculus_GRCm39': {
        'name': 'Mouse (Mus musculus)',
        'file': 'Mus_musculus_GRCm39.2bit',
        'ensembl': 'mus_musculus',
        'chr_prefix': 'chr'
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
        'chr_prefix': ''
    },
    'Triticum_aestivum_IWGSC': {
        'name': 'Wheat (Triticum aestivum)',
        'file': 'Triticum_aestivum_IWGSC.2bit',
        'ensembl': 'triticum_aestivum',
        'chr_prefix': '',
        'chunked': True,
        'split_dir': 'Triticum_aestivum_IWGSC_split',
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
        'chunked': True,
        'split_dir': 'Hordeum_vulgare_MorexV3_pseudomolecules_assembly_split',
    },
    'Solanum_lycopersicum_SL3': {
        'name': 'Tomato (Solanum lycopersicum)',
        'file': 'Solanum_lycopersicum_SL3.2bit',
        'ensembl': 'solanum_lycopersicum',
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
        'ensembl': 'pyricularia_oryzae',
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
        'chr_prefix': ''
    },
    'Bos_taurus_bosTau9': {
        'name': 'Cow (Bos taurus)',
        'file': 'Bos_taurus_bosTau9.2bit',
        'ensembl': 'bos_taurus',
        'chr_prefix': ''
    },
    'Sus_scrofa_susScr3': {
        # NOTE: key/filename say "susScr3" but the actual 2bit content is
        # Sscrofa11.1 / susScr11 (chr1=274,330,532). Verified by fingerprinting.
        # Filename kept for saved-job link stability; display name is the truth.
        'name': 'Pig (Sus scrofa) — Sscrofa11.1',
        'file': 'Sus_scrofa_susScr3.2bit',
        'ensembl': 'sus_scrofa',
        'chr_prefix': ''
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

# Resolve absolute paths and verify
GENOME_DIR = os.path.join(BASE_DIR, "genomes") # Plural 'genomes' folder
for key, data in GENOMES.items():
    data['path'] = os.path.join(GENOME_DIR, data['file'])
    if not os.path.exists(data['path']):
        print(f"WARNING: Genome file for {key} not found at {data['path']}")
    else:
        # Create WSL path for this genome
        if os.name == 'nt':
             # Convert C:\Users... to /mnt/c/Users/...
             drive, tail = os.path.splitdrive(data['path'])
             drive_letter = drive[0].lower()
             wsl_path = data['path'].replace('\\', '/').replace(f'{drive}', f'/mnt/{drive_letter}')
             data['wsl_path'] = wsl_path
        else:
            data['wsl_path'] = data['path']

# ============================================================
# ANALYSIS PARAMETERS
# ============================================================

# Default maximum mismatches for off-target search
DEFAULT_MAX_MISMATCHES = 4

# Maximum mismatches allowed (safety limit)
MAX_ALLOWED_MISMATCHES = 10

# ============================================================
# SERVER CONFIGURATION
# ============================================================

# Backend API port
BACKEND_PORT = 5010

# Enable CORS (needed for local development)
ENABLE_CORS = True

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
MAX_OFFTARGETS_PER_GUIDE = 10000  # Return top 10000 off-targets max

# ============================================================
# WSL CONFIGURATION
# ============================================================

# Detect if we're running inside WSL or on Windows
import platform

# Check if running inside WSL
IS_WSL = 'microsoft' in platform.uname().release.lower() or 'wsl' in platform.uname().release.lower()

# If on Windows, need to call 'wsl' prefix to run cas-offinder
# If already in WSL, run directly
USE_WSL = os.name == 'nt' and not IS_WSL  # Only use WSL prefix if on Windows and NOT in WSL

# WSL command prefix
WSL_PREFIX = "wsl" if USE_WSL else ""

# For backward compatibility, set default genome paths
DEFAULT_GENOME_CONFIG = GENOMES.get(DEFAULT_GENOME, {})
GENOME_WSL_PATH = DEFAULT_GENOME_CONFIG.get('wsl_path', '')

print(f"Configuration loaded:")
print(f"  Environment: {'WSL' if IS_WSL else 'Windows' if os.name == 'nt' else 'Linux'}")
print(f"  Default genome: {DEFAULT_GENOME} ({DEFAULT_GENOME_CONFIG.get('name', 'Unknown')})")
print(f"  Available genomes: {len(GENOMES)}")
print(f"  Cas-OFFinder: {CAS_OFFINDER_PATH}")
print(f"  Use WSL prefix: {USE_WSL}")