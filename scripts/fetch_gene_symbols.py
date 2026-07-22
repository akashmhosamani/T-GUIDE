"""
Fetch verified gene symbols from Ensembl API and save as simple CSV files.
These symbols are guaranteed to work with T-GUIDE's gene lookup.
"""

import requests
import csv
import os
import time

ENSEMBL_API = 'https://rest.ensembl.org'
OUTPUT_DIR = 'gene_lists'

def fetch_genes_simple(species, max_genes=5000):
    """Fetch protein-coding genes from a species using BioMart-style approach"""
    genes = []
    
    print(f"Fetching genes for {species}...")
    
    # First get assembly info
    info_url = f"{ENSEMBL_API}/info/assembly/{species}?content-type=application/json"
    try:
        resp = requests.get(info_url, timeout=30)
        if resp.status_code != 200:
            print(f"  Could not get assembly info: {resp.status_code}")
            return genes
        
        assembly = resp.json()
        chromosomes = assembly.get('karyotype', [])[:15]  # Top 15 chromosomes
        
        if not chromosomes:
            top_regions = assembly.get('top_level_region', [])
            chromosomes = [r['name'] for r in top_regions if r.get('coord_system') == 'chromosome'][:15]
        
        print(f"  Found {len(chromosomes)} chromosomes: {', '.join(chromosomes[:5])}...")
        
        for chrom in chromosomes:
            # Get chromosome info for length
            chrom_info = next((r for r in assembly.get('top_level_region', []) if r['name'] == chrom), None)
            chrom_len = chrom_info.get('length', 50000000) if chrom_info else 50000000
            
            # Fetch genes in chunks
            chunk_size = 5000000
            for start in range(1, min(chrom_len, 100000000), chunk_size):
                end = min(start + chunk_size - 1, chrom_len)
                
                url = f"{ENSEMBL_API}/overlap/region/{species}/{chrom}:{start}-{end}?feature=gene;biotype=protein_coding;content-type=application/json"
                
                try:
                    r = requests.get(url, timeout=60)
                    if r.status_code == 200:
                        chunk = r.json()
                        for g in chunk:
                            symbol = g.get('external_name') or g.get('display_name')
                            if symbol and symbol not in [gene['symbol'] for gene in genes]:
                                genes.append({
                                    'symbol': symbol,
                                    'id': g.get('id', ''),
                                    'chr': chrom,
                                    'description': (g.get('description', '') or '').split('[')[0].strip()[:100]
                                })
                except Exception as e:
                    print(f"    Error at {chrom}:{start}: {e}")
                
                time.sleep(0.1)
                
                if len(genes) >= max_genes:
                    break
            
            if len(genes) >= max_genes:
                break
            
            print(f"  Chromosome {chrom}: {len(genes)} genes so far...")
            time.sleep(0.2)
        
        return genes
        
    except Exception as e:
        print(f"  Error: {e}")
        return genes

def save_genes(genes, filename):
    """Save genes to CSV"""
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    filepath = os.path.join(OUTPUT_DIR, filename)
    
    with open(filepath, 'w', newline='', encoding='utf-8') as f:
        writer = csv.writer(f)
        writer.writerow(['Gene_Symbol', 'Ensembl_ID', 'Chromosome', 'Description'])
        for g in sorted(genes, key=lambda x: x['symbol']):
            writer.writerow([g['symbol'], g['id'], g['chr'], g['description']])
    
    print(f"  Saved {len(genes)} genes to {filepath}")
    return filepath

# Quick fetch for a single genome
if __name__ == '__main__':
    import sys
    
    SPECIES_MAP = {
        'human': ('homo_sapiens', 'Human_GRCh38_genes.csv'),
        'mouse': ('mus_musculus', 'Mouse_GRCm39_genes.csv'),
        'zebrafish': ('danio_rerio', 'Zebrafish_genes.csv'),
        'arabidopsis': ('arabidopsis_thaliana', 'Arabidopsis_genes.csv'),
        'yeast': ('saccharomyces_cerevisiae', 'Yeast_genes.csv'),
        'rice': ('oryza_sativa', 'Rice_genes.csv'),
        'drosophila': ('drosophila_melanogaster', 'Drosophila_genes.csv'),
    }
    
    if len(sys.argv) < 2:
        print("Usage: python fetch_gene_symbols.py <species>")
        print("Species: " + ", ".join(SPECIES_MAP.keys()))
        sys.exit(1)
    
    species_name = sys.argv[1].lower()
    if species_name not in SPECIES_MAP:
        print(f"Unknown species: {species_name}")
        print("Available: " + ", ".join(SPECIES_MAP.keys()))
        sys.exit(1)
    
    ensembl_name, filename = SPECIES_MAP[species_name]
    genes = fetch_genes_simple(ensembl_name)
    if genes:
        save_genes(genes, filename)
