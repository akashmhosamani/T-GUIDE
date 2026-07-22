"""
Download COMPLETE Gene Symbols from Ensembl BioMart
====================================================
FIXED: Uses correct virtual schemas for plants and fungi.

Usage:
  python download_all_genes_biomart.py              # Download all genomes
  python download_all_genes_biomart.py human mouse  # Download specific genomes
"""

import requests
import csv
import os
import sys
import time

OUTPUT_DIR = 'gene_lists'

# BioMart configurations
# (dataset, biomart_url, virtual_schema, display_name)
ALL_GENOMES = {
    # ===== VERTEBRATES (Main Ensembl - default schema) =====
    'human': ('hsapiens_gene_ensembl', 'https://www.ensembl.org/biomart/martservice', 'default', 'Human'),
    'mouse': ('mmusculus_gene_ensembl', 'https://www.ensembl.org/biomart/martservice', 'default', 'Mouse'),
    'zebrafish': ('drerio_gene_ensembl', 'https://www.ensembl.org/biomart/martservice', 'default', 'Zebrafish'),
    'rat': ('rnorvegicus_gene_ensembl', 'https://www.ensembl.org/biomart/martservice', 'default', 'Rat'),
    'chicken': ('ggallus_gene_ensembl', 'https://www.ensembl.org/biomart/martservice', 'default', 'Chicken'),
    'cow': ('btaurus_gene_ensembl', 'https://www.ensembl.org/biomart/martservice', 'default', 'Cow'),
    'pig': ('sscrofa_gene_ensembl', 'https://www.ensembl.org/biomart/martservice', 'default', 'Pig'),
    'drosophila': ('dmelanogaster_gene_ensembl', 'https://www.ensembl.org/biomart/martservice', 'default', 'Drosophila'),
    'celegans': ('celegans_gene_ensembl', 'https://www.ensembl.org/biomart/martservice', 'default', 'C. elegans'),
    
    # ===== PLANTS (Ensembl Plants - plants_mart schema) =====
    'arabidopsis': ('athaliana_eg_gene', 'https://plants.ensembl.org/biomart/martservice', 'plants_mart', 'Arabidopsis'),
    'rice_japonica': ('osativa_eg_gene', 'https://plants.ensembl.org/biomart/martservice', 'plants_mart', 'Rice (Japonica)'),
    'rice_indica': ('oindica_eg_gene', 'https://plants.ensembl.org/biomart/martservice', 'plants_mart', 'Rice (Indica)'),
    'maize': ('zmays_eg_gene', 'https://plants.ensembl.org/biomart/martservice', 'plants_mart', 'Maize'),
    'wheat': ('taestivum_eg_gene', 'https://plants.ensembl.org/biomart/martservice', 'plants_mart', 'Wheat'),
    'soybean': ('gmax_eg_gene', 'https://plants.ensembl.org/biomart/martservice', 'plants_mart', 'Soybean'),
    'sorghum': ('sbicolor_eg_gene', 'https://plants.ensembl.org/biomart/martservice', 'plants_mart', 'Sorghum'),
    'barley': ('hvulgare_eg_gene', 'https://plants.ensembl.org/biomart/martservice', 'plants_mart', 'Barley'),
    'tomato': ('slycopersicum_eg_gene', 'https://plants.ensembl.org/biomart/martservice', 'plants_mart', 'Tomato'),
    'potato': ('stuberosum_eg_gene', 'https://plants.ensembl.org/biomart/martservice', 'plants_mart', 'Potato'),
    'rapeseed': ('bnapus_eg_gene', 'https://plants.ensembl.org/biomart/martservice', 'plants_mart', 'Rapeseed'),
    'field_mustard': ('brapa_eg_gene', 'https://plants.ensembl.org/biomart/martservice', 'plants_mart', 'Field Mustard'),
    'mung_bean': ('vradiata_eg_gene', 'https://plants.ensembl.org/biomart/martservice', 'plants_mart', 'Mung Bean'),
    'foxtail': ('sviridis_eg_gene', 'https://plants.ensembl.org/biomart/martservice', 'plants_mart', 'Green Foxtail'),
    'banana': ('macuminata_eg_gene', 'https://plants.ensembl.org/biomart/martservice', 'plants_mart', 'Banana'),
    'cassava': ('mesculenta_eg_gene', 'https://plants.ensembl.org/biomart/martservice', 'plants_mart', 'Cassava'),
    
    # ===== FUNGI (Ensembl Fungi - fungi_mart schema) =====
    'yeast': ('scerevisiae_eg_gene', 'https://fungi.ensembl.org/biomart/martservice', 'fungi_mart', 'Yeast'),
    'rice_blast': ('poryzae_eg_gene', 'https://fungi.ensembl.org/biomart/martservice', 'fungi_mart', 'Rice Blast Fungus'),
    
    # ===== PROTISTS (Ensembl Protists) =====
    'potato_blight': ('pinfestans_eg_gene', 'https://protists.ensembl.org/biomart/martservice', 'protists_mart', 'Potato Blight'),
    
    # ===== BACTERIA (special handling may be needed) =====
    # E. coli uses Ensembl Bacteria which has a different structure
}


def get_biomart_query(dataset, schema):
    """Generate BioMart XML query with correct schema"""
    return f'''<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE Query>
<Query virtualSchemaName="{schema}" formatter="TSV" header="1" uniqueRows="1" count="" datasetConfigVersion="0.6">
    <Dataset name="{dataset}" interface="default">
        <Filter name="biotype" value="protein_coding"/>
        <Attribute name="external_gene_name"/>
        <Attribute name="ensembl_gene_id"/>
        <Attribute name="chromosome_name"/>
        <Attribute name="start_position"/>
        <Attribute name="end_position"/>
        <Attribute name="description"/>
    </Dataset>
</Query>'''


def download_genes_biomart(key, dataset, biomart_url, schema, display_name):
    """Download genes using BioMart API"""
    print(f"\nDownloading {display_name}...")
    print(f"   Dataset: {dataset}, Schema: {schema}")
    
    query = get_biomart_query(dataset, schema)
    
    try:
        response = requests.post(
            biomart_url,
            data={'query': query},
            timeout=300
        )
        
        if response.status_code != 200:
            print(f"  FAIL HTTP Error: {response.status_code}")
            return None
        
        text = response.text
        if 'ERROR' in text[:200] or 'Query ERROR' in text[:200]:
            # Try with different attribute names (some datasets use different names)
            print(f"  WARNING First attempt failed, trying alternative attributes...")
            query_alt = f'''<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE Query>
<Query virtualSchemaName="{schema}" formatter="TSV" header="1" uniqueRows="1" count="" datasetConfigVersion="0.6">
    <Dataset name="{dataset}" interface="default">
        <Attribute name="ensembl_gene_id"/>
        <Attribute name="ensembl_gene_id"/>
        <Attribute name="chromosome_name"/>
    </Dataset>
</Query>'''
            response = requests.post(biomart_url, data={'query': query_alt}, timeout=300)
            text = response.text
            
            if 'ERROR' in text[:200]:
                print(f"  FAIL BioMart Error: {text[:150]}...")
                return None
        
        # Parse TSV response
        lines = text.strip().split('\n')
        if len(lines) < 2:
            print(f"  FAIL No data returned")
            return None
        
        genes = []
        seen = set()
        
        for line in lines[1:]:  # Skip header
            parts = line.split('\t')
            if len(parts) >= 2:
                symbol = parts[0].strip()
                gene_id = parts[1].strip() if len(parts) > 1 else ''
                chrom = parts[2].strip() if len(parts) > 2 else ''
                start = parts[3].strip() if len(parts) > 3 else ''
                end = parts[4].strip() if len(parts) > 4 else ''
                desc = parts[5].strip()[:100] if len(parts) > 5 else ''
                
                if not symbol:
                    symbol = gene_id
                
                if symbol and symbol not in seen:
                    seen.add(symbol)
                    genes.append({
                        'symbol': symbol,
                        'id': gene_id,
                        'chr': chrom,
                        'start': start,
                        'end': end,
                        'description': desc.split('[')[0].strip()
                    })
        
        print(f"  OK Found {len(genes):,} protein-coding genes")
        return genes
        
    except requests.exceptions.Timeout:
        print(f"  FAIL Timeout")
        return None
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
    if len(sys.argv) > 1:
        keys = [k.lower() for k in sys.argv[1:]]
        genomes = {k: v for k, v in ALL_GENOMES.items() if k in keys}
        if not genomes:
            print("Unknown genome. Available:")
            for k in sorted(ALL_GENOMES.keys()):
                print(f"  - {k}")
            sys.exit(1)
    else:
        genomes = ALL_GENOMES
    
    print("="*60)
    print("T-GUIDE Gene Symbol Downloader (FIXED)")
    print("="*60)
    print(f"Downloading {len(genomes)} genomes...\n")
    
    results = []
    
    for key, (dataset, biomart_url, schema, display_name) in genomes.items():
        try:
            genes = download_genes_biomart(key, dataset, biomart_url, schema, display_name)
            
            if genes and len(genes) > 0:
                save_genes(genes, key, display_name)
                results.append((key, display_name, len(genes), 'OK'))
            else:
                results.append((key, display_name, 0, 'FAIL'))
        except Exception as e:
            print(f"  FAIL Error: {e}")
            results.append((key, display_name, 0, 'FAIL'))
        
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
    print(f"Files saved to: {os.path.abspath(OUTPUT_DIR)}/")


if __name__ == '__main__':
    main()
