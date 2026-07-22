"""
Fetch Gene Symbols for ALL T-GUIDE Genomes from Ensembl
========================================================
This script fetches protein-coding genes from Ensembl REST API
for all 29 genomes in T-GUIDE and saves them as CSV files.

Usage:
  python fetch_all_genes.py              # Fetch all genomes
  python fetch_all_genes.py human mouse  # Fetch specific genomes

Output: gene_lists/{species}_genes.csv
"""

import requests
import csv
import os
import time
import sys

ENSEMBL_API = 'https://rest.ensembl.org'
OUTPUT_DIR = 'gene_lists'

# All 29 genomes with their Ensembl species names and display names
ALL_GENOMES = {
    # Vertebrates
    'human': {'ensembl': 'homo_sapiens', 'name': 'Human (GRCh38)'},
    'mouse': {'ensembl': 'mus_musculus', 'name': 'Mouse (GRCm39)'},
    'zebrafish': {'ensembl': 'danio_rerio', 'name': 'Zebrafish'},
    'rat': {'ensembl': 'rattus_norvegicus', 'name': 'Rat'},
    'chicken': {'ensembl': 'gallus_gallus', 'name': 'Chicken'},
    'cow': {'ensembl': 'bos_taurus', 'name': 'Cow'},
    'pig': {'ensembl': 'sus_scrofa', 'name': 'Pig'},
    'drosophila': {'ensembl': 'drosophila_melanogaster', 'name': 'Drosophila'},
    'celegans': {'ensembl': 'caenorhabditis_elegans', 'name': 'C. elegans'},
    
    # Plants
    'arabidopsis': {'ensembl': 'arabidopsis_thaliana', 'name': 'Arabidopsis'},
    'rice_japonica': {'ensembl': 'oryza_sativa', 'name': 'Rice (Japonica)'},
    'rice_indica': {'ensembl': 'oryza_indica', 'name': 'Rice (Indica)'},
    'maize': {'ensembl': 'zea_mays', 'name': 'Maize/Corn'},
    'wheat': {'ensembl': 'triticum_aestivum', 'name': 'Wheat'},
    'soybean': {'ensembl': 'glycine_max', 'name': 'Soybean'},
    'sorghum': {'ensembl': 'sorghum_bicolor', 'name': 'Sorghum'},
    'barley': {'ensembl': 'hordeum_vulgare', 'name': 'Barley'},
    'tomato': {'ensembl': 'solanum_lycopersicum', 'name': 'Tomato'},
    'potato': {'ensembl': 'solanum_tuberosum', 'name': 'Potato'},
    'rapeseed': {'ensembl': 'brassica_napus', 'name': 'Rapeseed'},
    'field_mustard': {'ensembl': 'brassica_rapa', 'name': 'Field Mustard'},
    'mung_bean': {'ensembl': 'vigna_radiata', 'name': 'Mung Bean'},
    'foxtail': {'ensembl': 'setaria_viridis', 'name': 'Green Foxtail'},
    'banana': {'ensembl': 'musa_acuminata', 'name': 'Banana'},
    'cassava': {'ensembl': 'manihot_esculenta', 'name': 'Cassava'},
    
    # Fungi & Others
    'yeast': {'ensembl': 'saccharomyces_cerevisiae', 'name': 'Yeast'},
    'rice_blast': {'ensembl': 'pyricularia_oryzae', 'name': 'Rice Blast Fungus'},
    'potato_blight': {'ensembl': 'phytophthora_infestans', 'name': 'Potato Blight'},
    'ecoli': {'ensembl': 'escherichia_coli_str_k_12_substr_mg1655_gca_000005845', 'name': 'E. coli K12'},
}


def get_assembly_info(species):
    """Get assembly info to find chromosomes/regions"""
    url = f"{ENSEMBL_API}/info/assembly/{species}?content-type=application/json"
    try:
        resp = requests.get(url, timeout=30)
        if resp.status_code == 200:
            return resp.json()
    except Exception as e:
        print(f"  Error getting assembly: {e}")
    return None


def fetch_genes_for_region(species, region, start, end, max_genes=500):
    """Fetch genes for a specific region"""
    genes = []
    url = f"{ENSEMBL_API}/overlap/region/{species}/{region}:{start}-{end}?feature=gene;biotype=protein_coding;content-type=application/json"
    
    try:
        resp = requests.get(url, timeout=60)
        if resp.status_code == 200:
            data = resp.json()
            for g in data[:max_genes]:
                symbol = g.get('external_name') or g.get('gene_id') or g.get('id')
                if symbol:
                    genes.append({
                        'symbol': symbol,
                        'id': g.get('id', g.get('gene_id', '')),
                        'chr': region,
                        'start': g.get('start', ''),
                        'end': g.get('end', ''),
                        'description': (g.get('description', '') or '').split('[')[0].strip()[:100]
                    })
    except Exception as e:
        print(f"    Error at {region}:{start}-{end}: {e}")
    
    return genes


def fetch_all_genes(species, max_total=5000):
    """Fetch genes for a species by iterating through chromosomes"""
    print(f"\nFetching genes for {species}...")
    
    assembly = get_assembly_info(species)
    if not assembly:
        print(f"  Could not get assembly info for {species}")
        return []
    
    # Get regions to query
    karyotype = assembly.get('karyotype', [])
    top_regions = assembly.get('top_level_region', [])
    
    if karyotype:
        regions = karyotype[:20]  # Top 20 chromosomes
    else:
        # Use top_level_region for scaffold-level assemblies
        regions = [r['name'] for r in sorted(top_regions, key=lambda x: -x.get('length', 0))[:20]]
    
    print(f"  Found {len(regions)} regions to scan")
    
    all_genes = []
    seen_symbols = set()
    
    for i, region in enumerate(regions):
        if len(all_genes) >= max_total:
            break
            
        # Find region length
        region_info = next((r for r in top_regions if r['name'] == region), None)
        region_len = region_info.get('length', 10000000) if region_info else 10000000
        
        # Fetch in chunks
        chunk_size = 5000000  # 5 MB chunks
        for start in range(1, min(region_len, 50000000), chunk_size):
            end = min(start + chunk_size - 1, region_len)
            
            genes = fetch_genes_for_region(species, region, start, end)
            
            for g in genes:
                if g['symbol'] not in seen_symbols:
                    seen_symbols.add(g['symbol'])
                    all_genes.append(g)
            
            time.sleep(0.2)  # Rate limiting
            
            if len(all_genes) >= max_total:
                break
        
        print(f"  Region {region}: {len(all_genes)} genes so far")
    
    return all_genes


def save_genes(genes, key, name):
    """Save genes to CSV file"""
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    filename = f"{key}_genes.csv"
    filepath = os.path.join(OUTPUT_DIR, filename)
    
    with open(filepath, 'w', newline='', encoding='utf-8') as f:
        writer = csv.writer(f)
        writer.writerow(['Gene_Symbol', 'Ensembl_ID', 'Chromosome', 'Start', 'End', 'Description'])
        for g in sorted(genes, key=lambda x: x['symbol']):
            writer.writerow([g['symbol'], g['id'], g['chr'], g['start'], g['end'], g['description']])
    
    print(f"  OK Saved {len(genes)} genes to {filepath}")
    return filepath


def main():
    # Parse arguments
    if len(sys.argv) > 1:
        # Specific genomes requested
        keys_to_fetch = [k.lower() for k in sys.argv[1:]]
        genomes_to_process = {k: v for k, v in ALL_GENOMES.items() if k in keys_to_fetch}
        if not genomes_to_process:
            print("Unknown genomes. Available:")
            for k in ALL_GENOMES.keys():
                print(f"  - {k}")
            sys.exit(1)
    else:
        genomes_to_process = ALL_GENOMES
    
    print("="*60)
    print("T-GUIDE Gene Symbol Fetcher")
    print("="*60)
    print(f"Fetching genes for {len(genomes_to_process)} genomes...")
    print("This may take a while (rate-limited to avoid API overload)\n")
    
    results = []
    
    for key, info in genomes_to_process.items():
        species = info['ensembl']
        name = info['name']
        
        try:
            genes = fetch_all_genes(species, max_total=3000)
            if genes:
                filepath = save_genes(genes, key, name)
                results.append((key, name, len(genes), 'OK'))
            else:
                results.append((key, name, 0, 'FAIL No genes found'))
        except Exception as e:
            print(f"  Error: {e}")
            results.append((key, name, 0, f'FAIL Error: {e}'))
        
        time.sleep(1)  # Wait between species
    
    # Summary
    print("\n" + "="*60)
    print("SUMMARY")
    print("="*60)
    for key, name, count, status in results:
        print(f"{status} {name}: {count} genes")
    
    print(f"\nGene lists saved to: {os.path.abspath(OUTPUT_DIR)}/")


if __name__ == '__main__':
    main()
