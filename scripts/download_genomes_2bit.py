"""
Download Genome FASTA Files and Convert to 2bit Format (FIXED)
===============================================================
This script downloads genome assemblies from Ensembl FTP and converts
them to 2bit format for off-target analysis.

FIXES:
- Uses FTP protocol instead of HTTPS for reliability
- Lists directory to find correct filename
- Better error handling

Requirements:
- wget for downloading
- faToTwoBit tool from UCSC
- gunzip for decompression

Usage:
  python download_genomes_2bit.py human mouse  # Download specific
  python download_genomes_2bit.py              # Download all
"""

import os
import sys
import subprocess
import time

OUTPUT_DIR = 'genomes'

# All genomes with FTP directories (not specific filenames - we'll list the directory)
GENOME_CONFIG = {
    # ===== VERTEBRATES =====
    'human': {
        'ftp_dir': 'ftp://ftp.ensembl.org/pub/current_fasta/homo_sapiens/dna/',
        'pattern': 'dna.primary_assembly.fa.gz',
        'output': 'Homo_sapiens_GRCh38.2bit',
        'name': 'Human'
    },
    'mouse': {
        'ftp_dir': 'ftp://ftp.ensembl.org/pub/current_fasta/mus_musculus/dna/',
        'pattern': 'dna.primary_assembly.fa.gz',
        'output': 'Mus_musculus_GRCm39.2bit',
        'name': 'Mouse'
    },
    'zebrafish': {
        'ftp_dir': 'ftp://ftp.ensembl.org/pub/current_fasta/danio_rerio/dna/',
        'pattern': 'dna.primary_assembly.fa.gz',
        'output': 'Danio_rerio_GRCz11.2bit',
        'name': 'Zebrafish'
    },
    'rat': {
        'ftp_dir': 'ftp://ftp.ensembl.org/pub/current_fasta/rattus_norvegicus/dna/',
        'pattern': 'dna.toplevel.fa.gz',
        'output': 'Rat_rn6.2bit',
        'name': 'Rat'
    },
    'chicken': {
        'ftp_dir': 'ftp://ftp.ensembl.org/pub/current_fasta/gallus_gallus/dna/',
        'pattern': 'dna.toplevel.fa.gz',
        'output': 'Gallus_gallus_galGal6.2bit',
        'name': 'Chicken'
    },
    'cow': {
        'ftp_dir': 'ftp://ftp.ensembl.org/pub/current_fasta/bos_taurus/dna/',
        'pattern': 'dna.toplevel.fa.gz',
        'output': 'Bos_taurus_bosTau9.2bit',
        'name': 'Cow'
    },
    'pig': {
        'ftp_dir': 'ftp://ftp.ensembl.org/pub/current_fasta/sus_scrofa/dna/',
        'pattern': 'dna.toplevel.fa.gz',
        'output': 'Sus_scrofa_susScr3.2bit',
        'name': 'Pig'
    },
    'drosophila': {
        'ftp_dir': 'ftp://ftp.ensembl.org/pub/current_fasta/drosophila_melanogaster/dna/',
        'pattern': 'dna.toplevel.fa.gz',
        'output': 'Drosophila_melanogaster_BDGP6.2bit',
        'name': 'Drosophila'
    },
    'celegans': {
        'ftp_dir': 'ftp://ftp.ensembl.org/pub/current_fasta/caenorhabditis_elegans/dna/',
        'pattern': 'dna.toplevel.fa.gz',
        'output': 'Caenorhabditis_elegans_ce11.2bit',
        'name': 'C. elegans'
    },
    
    # ===== PLANTS =====
    'arabidopsis': {
        'ftp_dir': 'ftp://ftp.ensemblgenomes.ebi.ac.uk/pub/plants/current/fasta/arabidopsis_thaliana/dna/',
        'pattern': 'dna.toplevel.fa.gz',
        'output': 'Arabidopsis_thaliana_TAIR10.2bit',
        'name': 'Arabidopsis'
    },
    'rice_japonica': {
        'ftp_dir': 'ftp://ftp.ensemblgenomes.ebi.ac.uk/pub/plants/current/fasta/oryza_sativa/dna/',
        'pattern': 'dna.toplevel.fa.gz',
        'output': 'Oryza_sativa_japonica_IRGSP-1.2bit',
        'name': 'Rice (Japonica)'
    },
    'rice_indica': {
        'ftp_dir': 'ftp://ftp.ensemblgenomes.ebi.ac.uk/pub/plants/current/fasta/oryza_indica/dna/',
        'pattern': 'dna.toplevel.fa.gz',
        'output': 'Oryza_sativa_indica_ASM465v1.2bit',
        'name': 'Rice (Indica)'
    },
    'maize': {
        'ftp_dir': 'ftp://ftp.ensemblgenomes.ebi.ac.uk/pub/plants/current/fasta/zea_mays/dna/',
        'pattern': 'dna.toplevel.fa.gz',
        'output': 'Zea_mays_Zm-B73-REFERENCE-NAM-5.2bit',
        'name': 'Maize'
    },
    'wheat': {
        'ftp_dir': 'ftp://ftp.ensemblgenomes.ebi.ac.uk/pub/plants/current/fasta/triticum_aestivum/dna/',
        'pattern': 'dna.toplevel.fa.gz',
        'output': 'Triticum_aestivum_IWGSC.2bit',
        'name': 'Wheat (LARGE!)'
    },
    'soybean': {
        'ftp_dir': 'ftp://ftp.ensemblgenomes.ebi.ac.uk/pub/plants/current/fasta/glycine_max/dna/',
        'pattern': 'dna.toplevel.fa.gz',
        'output': 'Glycine_max_Glycine_max_v2.2bit',
        'name': 'Soybean'
    },
    'sorghum': {
        'ftp_dir': 'ftp://ftp.ensemblgenomes.ebi.ac.uk/pub/plants/current/fasta/sorghum_bicolor/dna/',
        'pattern': 'dna.toplevel.fa.gz',
        'output': 'Sorghum_bicolor_Sorghum_bicolor_NCBIv3.2bit',
        'name': 'Sorghum'
    },
    'barley': {
        'ftp_dir': 'ftp://ftp.ensemblgenomes.ebi.ac.uk/pub/plants/current/fasta/hordeum_vulgare/dna/',
        'pattern': 'dna.toplevel.fa.gz',
        'output': 'Hordeum_vulgare_MorexV3_pseudomolecules_assembly.2bit',
        'name': 'Barley'
    },
    'tomato': {
        'ftp_dir': 'ftp://ftp.ensemblgenomes.ebi.ac.uk/pub/plants/current/fasta/solanum_lycopersicum/dna/',
        'pattern': 'dna.toplevel.fa.gz',
        'output': 'Solanum_lycopersicum_SL3.2bit',
        'name': 'Tomato'
    },
    'potato': {
        'ftp_dir': 'ftp://ftp.ensemblgenomes.ebi.ac.uk/pub/plants/current/fasta/solanum_tuberosum/dna/',
        'pattern': 'dna.toplevel.fa.gz',
        'output': 'Solanum_tuberosum_SolTub_3.2bit',
        'name': 'Potato'
    },
    'rapeseed': {
        'ftp_dir': 'ftp://ftp.ensemblgenomes.ebi.ac.uk/pub/plants/current/fasta/brassica_napus/dna/',
        'pattern': 'dna.toplevel.fa.gz',
        'output': 'Brassica_napus_AST_PRJEB5043_v1.2bit',
        'name': 'Rapeseed'
    },
    'field_mustard': {
        'ftp_dir': 'ftp://ftp.ensemblgenomes.ebi.ac.uk/pub/plants/current/fasta/brassica_rapa/dna/',
        'pattern': 'dna.toplevel.fa.gz',
        'output': 'Brassica_rapa_Brapa_1.2bit',
        'name': 'Field Mustard'
    },
    'mung_bean': {
        'ftp_dir': 'ftp://ftp.ensemblgenomes.ebi.ac.uk/pub/plants/current/fasta/vigna_radiata/dna/',
        'pattern': 'dna.toplevel.fa.gz',
        'output': 'Vigna_radiata_Vradiata_ver6.2bit',
        'name': 'Mung Bean'
    },
    'foxtail': {
        'ftp_dir': 'ftp://ftp.ensemblgenomes.ebi.ac.uk/pub/plants/current/fasta/setaria_viridis/dna/',
        'pattern': 'dna.toplevel.fa.gz',
        'output': 'Setaria_viridis_Setaria_viridis_v2.2bit',
        'name': 'Green Foxtail'
    },
    'banana': {
        'ftp_dir': 'ftp://ftp.ensemblgenomes.ebi.ac.uk/pub/plants/current/fasta/musa_acuminata/dna/',
        'pattern': 'dna.toplevel.fa.gz',
        'output': 'Musa_acuminata_Musa_acuminata_v2.2bit',
        'name': 'Banana'
    },
    'cassava': {
        'ftp_dir': 'ftp://ftp.ensemblgenomes.ebi.ac.uk/pub/plants/current/fasta/manihot_esculenta/dna/',
        'pattern': 'dna.toplevel.fa.gz',
        'output': 'Manihot_esculenta_M.2bit',
        'name': 'Cassava'
    },
    
    # ===== FUNGI =====
    'yeast': {
        'ftp_dir': 'ftp://ftp.ensemblgenomes.ebi.ac.uk/pub/fungi/current/fasta/saccharomyces_cerevisiae/dna/',
        'pattern': 'dna.toplevel.fa.gz',
        'output': 'Saccharomyces_cerevisiae_R64-1-1.2bit',
        'name': 'Yeast'
    },
    'fission_yeast': {
        'ftp_dir': 'ftp://ftp.ensemblgenomes.ebi.ac.uk/pub/fungi/current/fasta/schizosaccharomyces_pombe/dna/',
        'pattern': 'dna.toplevel.fa.gz',
        'output': 'Schizosaccharomyces_pombe.2bit',
        'name': 'Fission Yeast'
    },
    'rice_blast': {
        'ftp_dir': 'ftp://ftp.ensemblgenomes.ebi.ac.uk/pub/fungi/current/fasta/pyricularia_oryzae/dna/',
        'pattern': 'dna.toplevel.fa.gz',
        'output': 'Magnaporthe_oryzae_MG8.2bit',
        'name': 'Rice Blast'
    },
    'aspergillus_nidulans': {
        'ftp_dir': 'ftp://ftp.ensemblgenomes.ebi.ac.uk/pub/fungi/current/fasta/aspergillus_nidulans/dna/',
        'pattern': 'dna.toplevel.fa.gz',
        'output': 'Aspergillus_nidulans.2bit',
        'name': 'A. nidulans'
    },
    'aspergillus_niger': {
        'ftp_dir': 'ftp://ftp.ensemblgenomes.ebi.ac.uk/pub/fungi/current/fasta/aspergillus_niger_cbs_513_88/dna/',
        'pattern': 'dna.toplevel.fa.gz',
        'output': 'Aspergillus_niger.2bit',
        'name': 'A. niger'
    },
    'candida': {
        'ftp_dir': 'ftp://ftp.ensemblgenomes.ebi.ac.uk/pub/fungi/current/fasta/candida_albicans/dna/',
        'pattern': 'dna.toplevel.fa.gz',
        'output': 'Candida_albicans.2bit',
        'name': 'Candida'
    },
    'neurospora': {
        'ftp_dir': 'ftp://ftp.ensemblgenomes.ebi.ac.uk/pub/fungi/current/fasta/neurospora_crassa/dna/',
        'pattern': 'dna.toplevel.fa.gz',
        'output': 'Neurospora_crassa.2bit',
        'name': 'Neurospora'
    },
    'fusarium': {
        'ftp_dir': 'ftp://ftp.ensemblgenomes.ebi.ac.uk/pub/fungi/current/fasta/fusarium_graminearum/dna/',
        'pattern': 'dna.toplevel.fa.gz',
        'output': 'Fusarium_graminearum.2bit',
        'name': 'Fusarium'
    },
    'botrytis': {
        'ftp_dir': 'ftp://ftp.ensemblgenomes.ebi.ac.uk/pub/fungi/current/fasta/botrytis_cinerea/dna/',
        'pattern': 'dna.toplevel.fa.gz',
        'output': 'Botrytis_cinerea.2bit',
        'name': 'Botrytis'
    },
    
    # ===== PROTISTS =====
    'potato_blight': {
        'ftp_dir': 'ftp://ftp.ensemblgenomes.ebi.ac.uk/pub/protists/current/fasta/phytophthora_infestans/dna/',
        'pattern': 'dna.toplevel.fa.gz',
        'output': 'Phytophthora_infestans_ASM14294v1.2bit',
        'name': 'Potato Blight'
    },
    
    # ===== BACTERIA =====
    'ecoli': {
        'ftp_dir': 'ftp://ftp.ensemblgenomes.ebi.ac.uk/pub/bacteria/current/fasta/bacteria_0_collection/escherichia_coli_str_k_12_substr_mg1655_gca_000005845/dna/',
        'pattern': 'dna.toplevel.fa.gz',
        'output': 'Escherichia_coli_K12_ASM584v2.2bit',
        'name': 'E. coli'
    },
    'bacillus': {
        'ftp_dir': 'ftp://ftp.ensemblgenomes.ebi.ac.uk/pub/bacteria/current/fasta/bacteria_0_collection/bacillus_subtilis_subsp_subtilis_str_168_gca_000009045/dna/',
        'pattern': 'dna.toplevel.fa.gz',
        'output': 'Bacillus_subtilis_168.2bit',
        'name': 'Bacillus'
    },
    'pseudomonas': {
        'ftp_dir': 'ftp://ftp.ensemblgenomes.ebi.ac.uk/pub/bacteria/current/fasta/bacteria_12_collection/pseudomonas_aeruginosa_pao1_gca_000006765/dna/',
        'pattern': 'dna.toplevel.fa.gz',
        'output': 'Pseudomonas_aeruginosa_PAO1.2bit',
        'name': 'Pseudomonas'
    },
}


def list_ftp_directory(ftp_dir):
    """List files in FTP directory and find the correct FASTA file"""
    print(f"    Listing FTP directory...")
    try:
        # Use curl to list directory
        result = subprocess.run(
            ['curl', '-s', '--list-only', ftp_dir],
            capture_output=True,
            text=True,
            timeout=60
        )
        if result.returncode == 0:
            files = result.stdout.strip().split('\n')
            return [f.strip() for f in files if f.strip()]
    except Exception as e:
        print(f"    List error: {e}")
    return []


def find_fasta_file(files, pattern):
    """Find the correct FASTA file matching pattern"""
    # Look for files matching pattern, prefer smaller files (not .rm. versions)
    matches = [f for f in files if pattern in f and '.rm.' not in f and 'nonchromosomal' not in f]
    if matches:
        # Prefer primary_assembly over toplevel if available
        for m in matches:
            if 'primary_assembly' in m:
                return m
        return matches[0]
    return None


def download_file(url, output_path):
    """Download a file using wget with FTP support"""
    print(f"    Downloading {os.path.basename(url)}...")
    try:
        result = subprocess.run(
            ['wget', '-q', '--show-progress', '-O', output_path, url],
            timeout=7200  # 2 hour timeout for large files
        )
        return result.returncode == 0
    except subprocess.TimeoutExpired:
        print(f"    Download timeout!")
        return False
    except Exception as e:
        print(f"    Download error: {e}")
        return False


def decompress_file(gz_path):
    """Decompress gzip file"""
    print(f"    Decompressing...")
    try:
        result = subprocess.run(['gunzip', '-f', gz_path], capture_output=True, timeout=1800)
        return result.returncode == 0
    except Exception as e:
        print(f"    Decompress error: {e}")
        return False


def convert_to_2bit(fasta_path, twobit_path):
    """Convert FASTA to 2bit format"""
    print(f"    Converting to 2bit...")
    try:
        result = subprocess.run(
            ['faToTwoBit', fasta_path, twobit_path],
            capture_output=True,
            timeout=3600
        )
        return result.returncode == 0
    except Exception as e:
        print(f"    Convert error: {e}")
        return False


def process_genome(key, config):
    """Download and convert a genome"""
    print(f"\nProcessing {config['name']} ({key})...")
    
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    output_2bit = os.path.join(OUTPUT_DIR, config['output'])
    
    # Skip if already exists
    if os.path.exists(output_2bit):
        print(f"    OK Already exists!")
        return True
    
    # List FTP directory to find correct file
    files = list_ftp_directory(config['ftp_dir'])
    if not files:
        print(f"    FAIL Could not list FTP directory")
        return False
    
    # Find the FASTA file
    fasta_file = find_fasta_file(files, config['pattern'])
    if not fasta_file:
        print(f"    FAIL Could not find FASTA file matching '{config['pattern']}'")
        print(f"    Available files: {files[:5]}...")
        return False
    
    print(f"    Found: {fasta_file}")
    
    # Download
    url = config['ftp_dir'] + fasta_file
    gz_path = os.path.join(OUTPUT_DIR, fasta_file)
    
    if not os.path.exists(gz_path):
        if not download_file(url, gz_path):
            return False
    
    # Decompress
    fasta_path = gz_path[:-3]  # Remove .gz
    if not os.path.exists(fasta_path):
        if not decompress_file(gz_path):
            return False
    
    # Convert to 2bit
    if not convert_to_2bit(fasta_path, output_2bit):
        return False
    
    # Cleanup FASTA (save space)
    if os.path.exists(fasta_path):
        os.remove(fasta_path)
    if os.path.exists(gz_path):
        os.remove(gz_path)
    
    print(f"    OK Created: {output_2bit}")
    return True


def main():
    print("="*60)
    print("Genome Download and 2bit Conversion Tool (FIXED)")
    print("="*60)
    
    # Check required tools
    for tool in ['wget', 'curl', 'gunzip', 'faToTwoBit']:
        try:
            subprocess.run([tool, '--version'], capture_output=True)
        except FileNotFoundError:
            print(f"\nFAIL Required tool not found: {tool}")
            if tool == 'faToTwoBit':
                print("Install with: conda install -c bioconda ucsc-fatotwobit")
            return
    
    # Parse arguments
    if len(sys.argv) > 1:
        keys = [k.lower() for k in sys.argv[1:]]
        genomes = {k: v for k, v in GENOME_CONFIG.items() if k in keys}
        if not genomes:
            print("\nUnknown genome(s). Available:")
            for k in sorted(GENOME_CONFIG.keys()):
                print(f"  - {k}")
            return
    else:
        genomes = GENOME_CONFIG
    
    print(f"\nProcessing {len(genomes)} genome(s)...")
    print(f"Output: {os.path.abspath(OUTPUT_DIR)}/")
    
    results = []
    for key, config in genomes.items():
        try:
            success = process_genome(key, config)
            results.append((key, config['name'], 'OK' if success else 'FAIL'))
        except Exception as e:
            print(f"    FAIL Error: {e}")
            results.append((key, config['name'], 'FAIL'))
    
    # Summary
    print("\n" + "="*60)
    print("SUMMARY")
    print("="*60)
    success = sum(1 for r in results if r[2] == 'OK')
    for key, name, status in results:
        print(f"{status} {name}")
    print(f"\nOK Completed: {success}/{len(results)}")


if __name__ == '__main__':
    main()
