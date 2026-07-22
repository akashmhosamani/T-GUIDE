"""
Gene Reference File Generator for T-GUIDE
Fetches all protein-coding genes from Ensembl and saves as CSV files
Run this script to generate downloadable gene lists for each genome
"""

import requests
import csv
import os
import time
from datetime import datetime

# Ensembl REST API
ENSEMBL_API = 'https://rest.ensembl.org'

# Genomes to fetch - only those available in main Ensembl
GENOMES = {
    'Homo_sapiens_GRCh38': {'ensembl': 'homo_sapiens', 'name': 'Human (hg38)'},
    'Mus_musculus_GRCm39': {'ensembl': 'mus_musculus', 'name': 'Mouse (mm39)'},
    'Danio_rerio_GRCz11': {'ensembl': 'danio_rerio', 'name': 'Zebrafish'},
    'Drosophila_melanogaster_BDGP6': {'ensembl': 'drosophila_melanogaster', 'name': 'Drosophila'},
    'Caenorhabditis_elegans_ce11': {'ensembl': 'caenorhabditis_elegans', 'name': 'C. elegans'},
    'Arabidopsis_thaliana_TAIR10': {'ensembl': 'arabidopsis_thaliana', 'name': 'Arabidopsis'},
    'Oryza_sativa_japonica_IRGSP-1': {'ensembl': 'oryza_sativa', 'name': 'Rice (Japonica)'},
    'Zea_mays_Zm-B73-REFERENCE-NAM-5': {'ensembl': 'zea_mays', 'name': 'Maize/Corn'},
    'Saccharomyces_cerevisiae_R64-1-1': {'ensembl': 'saccharomyces_cerevisiae', 'name': 'Yeast'},
    'Glycine_max_Glycine_max_v2': {'ensembl': 'glycine_max', 'name': 'Soybean'},
    'Solanum_lycopersicum_SL3': {'ensembl': 'solanum_lycopersicum', 'name': 'Tomato'},
    'Triticum_aestivum_IWGSC': {'ensembl': 'triticum_aestivum', 'name': 'Wheat'},
}

# Output directory
OUTPUT_DIR = 'gene_lists'


def fetch_genes(species, biotype='protein_coding'):
    """
    Fetch all genes of a specific biotype from Ensembl
    Returns list of gene dictionaries
    """
    genes = []
    
    # Use the lookup endpoint with expand to get genes
    # First, we need to get all gene IDs using the info/assembly endpoint
    print(f"  Fetching chromosomes for {species}...")
    
    try:
        # Get assembly info to know all seq_regions
        assembly_url = f"{ENSEMBL_API}/info/assembly/{species}?content-type=application/json"
        response = requests.get(assembly_url, timeout=30)
        
        if response.status_code != 200:
            print(f"  ERROR: Could not fetch assembly info for {species}: {response.status_code}")
            return genes
        
        assembly_data = response.json()
        
        # Get top-level regions (chromosomes)
        regions = assembly_data.get('top_level_region', [])
        chromosomes = [r['name'] for r in regions if r.get('coord_system') == 'chromosome'][:30]  # Limit to 30 chromosomes
        
        if not chromosomes:
            # Fallback to karyotype
            chromosomes = assembly_data.get('karyotype', [])[:30]
        
        print(f"  Found {len(chromosomes)} chromosomes/scaffolds")
        
        # Fetch genes from each chromosome using overlap endpoint
        for i, chrom in enumerate(chromosomes):
            print(f"  Fetching genes from {chrom} ({i+1}/{len(chromosomes)})...")
            
            try:
                # Get chromosome length
                chrom_info = next((r for r in regions if r['name'] == chrom), None)
                if chrom_info:
                    chrom_len = chrom_info.get('length', 10000000)
                else:
                    chrom_len = 10000000
                
                # Fetch in chunks of 5Mb to avoid timeout
                chunk_size = 5000000
                for start in range(1, min(chrom_len, 300000000), chunk_size):  # Limit to 300Mb per chrom
                    end = min(start + chunk_size - 1, chrom_len)
                    
                    overlap_url = f"{ENSEMBL_API}/overlap/region/{species}/{chrom}:{start}-{end}?feature=gene;biotype={biotype};content-type=application/json"
                    
                    overlap_response = requests.get(overlap_url, timeout=60)
                    
                    if overlap_response.status_code == 200:
                        chunk_genes = overlap_response.json()
                        for g in chunk_genes:
                            gene_info = {
                                'symbol': g.get('external_name', g.get('id', 'N/A')),
                                'ensembl_id': g.get('id', ''),
                                'description': g.get('description', '').split('[')[0].strip() if g.get('description') else '',
                                'chromosome': chrom,
                                'start': g.get('start', ''),
                                'end': g.get('end', ''),
                                'strand': '+' if g.get('strand', 1) == 1 else '-',
                                'biotype': g.get('biotype', biotype)
                            }
                            # Only add if it has a symbol
                            if gene_info['symbol'] and gene_info['symbol'] != 'N/A':
                                genes.append(gene_info)
                    
                    time.sleep(0.1)  # Rate limiting
                    
            except Exception as e:
                print(f"    Error fetching {chrom}: {e}")
                continue
            
            time.sleep(0.2)  # Rate limiting between chromosomes
        
        # Remove duplicates based on ensembl_id
        seen = set()
        unique_genes = []
        for g in genes:
            if g['ensembl_id'] not in seen:
                seen.add(g['ensembl_id'])
                unique_genes.append(g)
        
        return unique_genes
        
    except Exception as e:
        print(f"  ERROR: {e}")
        return genes


def save_to_csv(genes, genome_key, genome_name, output_dir):
    """Save genes to CSV file"""
    if not genes:
        print(f"  No genes to save for {genome_key}")
        return None
    
    os.makedirs(output_dir, exist_ok=True)
    
    filename = f"{genome_key}_genes.csv"
    filepath = os.path.join(output_dir, filename)
    
    # Sort by chromosome, then by start position
    genes.sort(key=lambda x: (str(x['chromosome']), int(x['start']) if x['start'] else 0))
    
    with open(filepath, 'w', newline='', encoding='utf-8') as f:
        writer = csv.writer(f)
        # Header
        writer.writerow(['Gene Symbol', 'Ensembl ID', 'Description', 'Chromosome', 'Start', 'End', 'Strand', 'Biotype'])
        
        for gene in genes:
            writer.writerow([
                gene['symbol'],
                gene['ensembl_id'],
                gene['description'],
                gene['chromosome'],
                gene['start'],
                gene['end'],
                gene['strand'],
                gene['biotype']
            ])
    
    print(f"  Saved {len(genes)} genes to {filepath}")
    return filepath


def generate_all_gene_lists():
    """Generate gene lists for all genomes"""
    print("=" * 60)
    print("Gene Reference File Generator for T-GUIDE")
    print(f"Started at: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print("=" * 60)
    
    results = {}
    
    for genome_key, genome_info in GENOMES.items():
        print(f"\n{'='*40}")
        print(f"Processing: {genome_info['name']} ({genome_key})")
        print(f"{'='*40}")
        
        species = genome_info['ensembl']
        
        # Fetch genes
        genes = fetch_genes(species)
        
        if genes:
            # Save to CSV
            filepath = save_to_csv(genes, genome_key, genome_info['name'], OUTPUT_DIR)
            results[genome_key] = {
                'name': genome_info['name'],
                'gene_count': len(genes),
                'file': filepath
            }
        else:
            print(f"  Failed to fetch genes for {genome_key}")
            results[genome_key] = {
                'name': genome_info['name'],
                'gene_count': 0,
                'file': None
            }
        
        # Pause between genomes to be nice to the API
        time.sleep(1)
    
    # Print summary
    print("\n" + "=" * 60)
    print("SUMMARY")
    print("=" * 60)
    
    for genome_key, result in results.items():
        status = f"{result['gene_count']:,} genes" if result['gene_count'] > 0 else "FAILED"
        print(f"  {result['name']}: {status}")
    
    print(f"\nCompleted at: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print(f"Output directory: {os.path.abspath(OUTPUT_DIR)}")
    
    return results


def generate_single_genome(genome_key):
    """Generate gene list for a single genome"""
    if genome_key not in GENOMES:
        print(f"Unknown genome: {genome_key}")
        print(f"Available genomes: {', '.join(GENOMES.keys())}")
        return None
    
    genome_info = GENOMES[genome_key]
    print(f"Processing: {genome_info['name']} ({genome_key})")
    
    genes = fetch_genes(genome_info['ensembl'])
    
    if genes:
        filepath = save_to_csv(genes, genome_key, genome_info['name'], OUTPUT_DIR)
        print(f"Generated: {filepath} ({len(genes):,} genes)")
        return filepath
    else:
        print("Failed to fetch genes")
        return None


if __name__ == '__main__':
    import sys
    
    if len(sys.argv) > 1:
        # Generate for specific genome
        genome_key = sys.argv[1]
        generate_single_genome(genome_key)
    else:
        # Generate for all genomes (this takes a LONG time!)
        print("Usage: python generate_gene_lists.py [genome_key]")
        print("       python generate_gene_lists.py Homo_sapiens_GRCh38")
        print("\nTo generate ALL genomes, run with 'all':")
        print("       python generate_gene_lists.py all")
        print("\nAvailable genomes:")
        for key, info in GENOMES.items():
            print(f"  {key} - {info['name']}")
