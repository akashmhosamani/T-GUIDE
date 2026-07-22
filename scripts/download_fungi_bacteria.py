"""
Download Gene Symbols for Additional Fungi and handle Bacteria
==============================================================
- Fungi: Uses Ensembl Fungi BioMart (fungi_mart schema)
- Bacteria: Uses REST API (BioMart discontinued for bacteria)

Usage:
  python download_fungi_bacteria.py
"""

import requests
import csv
import os
import time

OUTPUT_DIR = 'gene_lists'

# Additional Fungi genomes for BioMart
FUNGI_GENOMES = {
    # Rice Blast Fungus - try both dataset names
    'rice_blast_mg8': ('moryzae_eg_gene', 'https://fungi.ensembl.org/biomart/martservice', 'fungi_mart', 'Rice Blast (MG8)'),
    
    # Common research fungi
    'aspergillus_nidulans': ('anidulans_eg_gene', 'https://fungi.ensembl.org/biomart/martservice', 'fungi_mart', 'Aspergillus nidulans'),
    'aspergillus_fumigatus': ('afumigatus_eg_gene', 'https://fungi.ensembl.org/biomart/martservice', 'fungi_mart', 'Aspergillus fumigatus'),
    'aspergillus_niger': ('aniger_eg_gene', 'https://fungi.ensembl.org/biomart/martservice', 'fungi_mart', 'Aspergillus niger'),
    'candida_albicans': ('calbicans_eg_gene', 'https://fungi.ensembl.org/biomart/martservice', 'fungi_mart', 'Candida albicans'),
    'neurospora_crassa': ('ncrassa_eg_gene', 'https://fungi.ensembl.org/biomart/martservice', 'fungi_mart', 'Neurospora crassa'),
    'fusarium_graminearum': ('fgraminearum_eg_gene', 'https://fungi.ensembl.org/biomart/martservice', 'fungi_mart', 'Fusarium graminearum'),
    'botrytis_cinerea': ('bcinerea_eg_gene', 'https://fungi.ensembl.org/biomart/martservice', 'fungi_mart', 'Botrytis cinerea'),
    'schizosaccharomyces_pombe': ('spombe_eg_gene', 'https://fungi.ensembl.org/biomart/martservice', 'fungi_mart', 'Fission Yeast'),
}

# For bacteria, we use REST API instead of BioMart (discontinued)
BACTERIA_CONFIG = {
    'ecoli_k12': {
        'species': 'escherichia_coli_str_k_12_substr_mg1655_gca_000005845',
        'name': 'E. coli K12'
    },
    'bacillus_subtilis': {
        'species': 'bacillus_subtilis_subsp_subtilis_str_168_gca_000009045',
        'name': 'Bacillus subtilis'
    },
    'pseudomonas_aeruginosa': {
        'species': 'pseudomonas_aeruginosa_pao1_gca_000006765',
        'name': 'Pseudomonas aeruginosa'
    },
}


def get_biomart_query(dataset, schema):
    """Generate BioMart XML query"""
    return f'''<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE Query>
<Query virtualSchemaName="{schema}" formatter="TSV" header="1" uniqueRows="1" count="" datasetConfigVersion="0.6">
    <Dataset name="{dataset}" interface="default">
        <Attribute name="external_gene_name"/>
        <Attribute name="ensembl_gene_id"/>
        <Attribute name="chromosome_name"/>
    </Dataset>
</Query>'''


def download_fungi_biomart(key, dataset, biomart_url, schema, display_name):
    """Download genes using BioMart for fungi"""
    print(f"\nDownloading {display_name}...")
    
    query = get_biomart_query(dataset, schema)
    
    try:
        response = requests.post(biomart_url, data={'query': query}, timeout=300)
        
        if response.status_code != 200:
            print(f"  FAIL HTTP Error: {response.status_code}")
            return None
        
        text = response.text
        if 'ERROR' in text[:200]:
            print(f"  FAIL BioMart Error: {text[:100]}...")
            return None
        
        lines = text.strip().split('\n')
        if len(lines) < 2:
            print(f"  FAIL No data returned")
            return None
        
        genes = []
        seen = set()
        
        for line in lines[1:]:
            parts = line.split('\t')
            if len(parts) >= 2:
                symbol = parts[0].strip() or parts[1].strip()
                gene_id = parts[1].strip() if len(parts) > 1 else ''
                chrom = parts[2].strip() if len(parts) > 2 else ''
                
                if symbol and symbol not in seen:
                    seen.add(symbol)
                    genes.append({
                        'symbol': symbol,
                        'id': gene_id,
                        'chr': chrom,
                        'start': '',
                        'end': '',
                        'description': ''
                    })
        
        print(f"  OK Found {len(genes):,} genes")
        return genes
        
    except Exception as e:
        print(f"  FAIL Error: {e}")
        return None


def download_bacteria_rest(key, species_name, display_name):
    """Download bacteria genes using REST API (BioMart discontinued for bacteria)"""
    print(f"\nDownloading {display_name} via REST API...")
    print(f"   (BioMart discontinued for bacteria - using slower REST method)")
    
    # Get assembly info first
    assembly_url = f"https://rest.ensembl.org/info/assembly/{species_name}?content-type=application/json"
    
    try:
        resp = requests.get(assembly_url, timeout=30)
        if resp.status_code != 200:
            print(f"  FAIL Species not found: {species_name}")
            return None
        
        assembly = resp.json()
        regions = assembly.get('top_level_region', [])[:5]  # Top 5 regions
        
        genes = []
        seen = set()
        
        for region in regions:
            region_name = region['name']
            region_len = region.get('length', 5000000)
            
            # Fetch genes in chunks
            for start in range(1, min(region_len, 5000000), 500000):
                end = min(start + 500000, region_len)
                
                url = f"https://rest.ensembl.org/overlap/region/{species_name}/{region_name}:{start}-{end}?feature=gene;content-type=application/json"
                
                try:
                    r = requests.get(url, timeout=60)
                    if r.status_code == 200:
                        data = r.json()
                        for g in data:
                            symbol = g.get('external_name') or g.get('gene_id') or g.get('id', '')
                            if symbol and symbol not in seen:
                                seen.add(symbol)
                                genes.append({
                                    'symbol': symbol,
                                    'id': g.get('id', ''),
                                    'chr': region_name,
                                    'start': g.get('start', ''),
                                    'end': g.get('end', ''),
                                    'description': g.get('description', '')[:100] if g.get('description') else ''
                                })
                except Exception as e:
                    pass
                
                time.sleep(0.2)
            
            time.sleep(0.3)
        
        print(f"  OK Found {len(genes):,} genes")
        return genes
        
    except Exception as e:
        print(f"  FAIL Error: {e}")
        return None


def save_genes(genes, key, display_name):
    """Save genes to CSV"""
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    filename = f"{key}_genes.csv"
    filepath = os.path.join(OUTPUT_DIR, filename)
    
    with open(filepath, 'w', newline='', encoding='utf-8') as f:
        writer = csv.writer(f)
        writer.writerow(['Gene_Symbol', 'Ensembl_ID', 'Chromosome', 'Start', 'End', 'Description'])
        for g in sorted(genes, key=lambda x: x['symbol']):
            writer.writerow([g['symbol'], g['id'], g['chr'], g['start'], g['end'], g['description']])
    
    print(f"  Saved to {filepath}")
    return filepath


def main():
    print("="*60)
    print("Fungi & Bacteria Gene Symbol Downloader")
    print("="*60)
    
    results = []
    
    # Download Fungi via BioMart
    print("\n--- FUNGI (via BioMart) ---")
    for key, (dataset, biomart_url, schema, display_name) in FUNGI_GENOMES.items():
        try:
            genes = download_fungi_biomart(key, dataset, biomart_url, schema, display_name)
            if genes and len(genes) > 0:
                save_genes(genes, key, display_name)
                results.append((key, display_name, len(genes), 'OK'))
            else:
                results.append((key, display_name, 0, 'FAIL'))
        except Exception as e:
            print(f"  FAIL Error: {e}")
            results.append((key, display_name, 0, 'FAIL'))
        time.sleep(2)
    
    # Download Bacteria via REST API
    print("\n--- BACTERIA (via REST API) ---")
    for key, config in BACTERIA_CONFIG.items():
        try:
            genes = download_bacteria_rest(key, config['species'], config['name'])
            if genes and len(genes) > 0:
                save_genes(genes, key, config['name'])
                results.append((key, config['name'], len(genes), 'OK'))
            else:
                results.append((key, config['name'], 0, 'FAIL'))
        except Exception as e:
            print(f"  FAIL Error: {e}")
            results.append((key, config['name'], 0, 'FAIL'))
        time.sleep(2)
    
    # Summary
    print("\n" + "="*60)
    print("DOWNLOAD SUMMARY")
    print("="*60)
    
    success = 0
    for key, name, count, status in results:
        print(f"{status} {name}: {count:,} genes")
        if status == 'OK':
            success += 1
    
    print(f"\nOK Successfully downloaded: {success}/{len(results)}")


if __name__ == '__main__':
    main()
