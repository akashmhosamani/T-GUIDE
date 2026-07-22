"""
Test all genome configurations against Ensembl API
Run this script to verify which genomes work
"""

import requests
import time

ENSEMBL_API = 'https://rest.ensembl.org'

# All genomes from script.js GENOME_CONFIG with test genes
GENOMES_TO_TEST = [
    # Vertebrates & Metazoa
    ('Homo_sapiens_GRCh38', 'homo_sapiens', 'TP53'),
    ('Mus_musculus_GRCm39', 'mus_musculus', 'Trp53'),
    ('Danio_rerio_GRCz11', 'danio_rerio', 'tp53'),
    ('Rat_rn6', 'rattus_norvegicus', 'Tp53'),
    ('Gallus_gallus_galGal6', 'gallus_gallus', 'TP53'),
    ('Bos_taurus_bosTau9', 'bos_taurus', 'TP53'),
    ('Sus_scrofa_susScr3', 'sus_scrofa', 'TP53'),
    ('Drosophila_melanogaster_BDGP6', 'drosophila_melanogaster', 'p53'),
    ('Caenorhabditis_elegans_ce11', 'caenorhabditis_elegans', 'unc-22'),
    
    # Plants
    ('Arabidopsis_thaliana_TAIR10', 'arabidopsis_thaliana', 'FLC'),
    ('Oryza_sativa_japonica_IRGSP-1', 'oryza_sativa', 'Hd1'),
    ('Oryza_sativa_indica_ASM465v1', 'oryza_indica_group', None),  # No common gene symbol
    ('Zea_mays_Zm-B73-REFERENCE-NAM-5', 'zea_mays', 'tb1'),
    ('Triticum_aestivum_IWGSC', 'triticum_aestivum', None),
    ('Glycine_max_Glycine_max_v2', 'glycine_max', None),
    ('Sorghum_bicolor_Sorghum_bicolor_NCBIv3', 'sorghum_bicolor', None),
    ('Hordeum_vulgare_MorexV3_pseudomolecules_assembly', 'hordeum_vulgare', None),
    ('Solanum_lycopersicum_SL3', 'solanum_lycopersicum', None),
    ('Solanum_tuberosum_SolTub_3', 'solanum_tuberosum', None),
    ('Brassica_napus_AST_PRJEB5043_v1', 'brassica_napus', None),
    ('Brassica_rapa_Brapa_1', 'brassica_rapa', None),
    ('Vigna_radiata_Vradiata_ver6', 'vigna_radiata', None),
    ('Setaria_viridis_Setaria_viridis_v2', 'setaria_viridis', None),
    ('Musa_acuminata_Musa_acuminata_v2', 'musa_acuminata', None),
    ('Manihot_esculenta_M', 'manihot_esculenta', None),
    
    # Fungi & Others
    ('Saccharomyces_cerevisiae_R64-1-1', 'saccharomyces_cerevisiae', 'GAL4'),
    ('Magnaporthe_oryzae_MG8', 'pyricularia_oryzae', None),
    ('Phytophthora_infestans_ASM14294v1', 'phytophthora_infestans', None),
    ('Escherichia_coli_K12_ASM584v2', 'escherichia_coli_str_k_12_substr_mg1655_gca_000005845', 'lacZ'),
]

def test_species_exists(species_name):
    """Check if species exists in Ensembl via info/species"""
    url = f"{ENSEMBL_API}/info/species?content-type=application/json"
    try:
        resp = requests.get(url, timeout=30)
        if resp.status_code == 200:
            data = resp.json()
            species_list = [s['name'] for s in data.get('species', [])]
            return species_name in species_list
    except Exception as e:
        print(f"Error checking species list: {e}")
    return None

def test_assembly(species_name):
    """Check if species has assembly info"""
    url = f"{ENSEMBL_API}/info/assembly/{species_name}?content-type=application/json"
    try:
        resp = requests.get(url, timeout=30)
        if resp.status_code == 200:
            data = resp.json()
            return {
                'assembly_name': data.get('assembly_name', 'N/A'),
                'chromosomes': len(data.get('karyotype', [])),
                'top_level': len(data.get('top_level_region', []))
            }
        else:
            return None
    except:
        return None

def test_gene_lookup(species_name, gene_symbol):
    """Test if gene lookup works"""
    if not gene_symbol:
        return 'NO_TEST_GENE'
    
    url = f"{ENSEMBL_API}/lookup/symbol/{species_name}/{gene_symbol}?content-type=application/json"
    try:
        resp = requests.get(url, timeout=30)
        if resp.status_code == 200:
            data = resp.json()
            return {
                'id': data.get('id'),
                'display_name': data.get('display_name'),
                'chr': data.get('seq_region_name')
            }
        else:
            return f'ERROR_{resp.status_code}'
    except Exception as e:
        return f'EXCEPTION: {str(e)}'

def main():
    results = []
    
    print("="*80)
    print("T-GUIDE GENOME VERIFICATION REPORT")
    print("="*80)
    print(f"Testing {len(GENOMES_TO_TEST)} genomes against Ensembl API...\n")
    
    for i, (dropdown, ensembl, test_gene) in enumerate(GENOMES_TO_TEST, 1):
        print(f"[{i:2}/{len(GENOMES_TO_TEST)}] Testing {ensembl}...", end=" ")
        
        # Test assembly info
        assembly = test_assembly(ensembl)
        
        # Test gene lookup
        gene_result = test_gene_lookup(ensembl, test_gene)
        
        # Determine status
        if assembly:
            if gene_result == 'NO_TEST_GENE':
                status = 'OK WORKS (assembly found, no gene tested)'
            elif isinstance(gene_result, dict):
                status = f'OK WORKS (gene: {gene_result.get("display_name")})'
            else:
                status = f'WARNING PARTIAL (assembly ok, gene lookup failed: {gene_result})'
        else:
            status = 'FAIL FAILED (no assembly info)'
        
        print(status)
        
        results.append({
            'dropdown': dropdown,
            'ensembl': ensembl,
            'test_gene': test_gene,
            'assembly': assembly,
            'gene_result': gene_result,
            'status': status
        })
        
        time.sleep(0.3)  # Rate limiting
    
    # Write report
    print("\n" + "="*80)
    print("DETAILED RESULTS")
    print("="*80)
    
    working = [r for r in results if 'OK' in r['status']]
    partial = [r for r in results if 'WARNING' in r['status']]
    failed = [r for r in results if 'FAIL' in r['status']]
    
    print(f"\nOK WORKING: {len(working)}")
    print(f"WARNING PARTIAL: {len(partial)}")
    print(f"FAIL FAILED: {len(failed)}")
    
    # Save to file
    with open('GENOME_TEST_RESULTS.txt', 'w', encoding='utf-8') as f:
        f.write("="*80 + "\n")
        f.write("T-GUIDE GENOME VERIFICATION RESULTS\n")
        f.write("="*80 + "\n\n")
        
        f.write(f"Total Genomes: {len(results)}\n")
        f.write(f"OK Working: {len(working)}\n")
        f.write(f"WARNING Partial: {len(partial)}\n")
        f.write(f"FAIL Failed: {len(failed)}\n\n")
        
        f.write("="*80 + "\n")
        f.write("DETAILED RESULTS\n")
        f.write("="*80 + "\n\n")
        
        for r in results:
            f.write(f"Dropdown: {r['dropdown']}\n")
            f.write(f"Ensembl:  {r['ensembl']}\n")
            f.write(f"Status:   {r['status']}\n")
            if r['assembly']:
                f.write(f"Assembly: {r['assembly']['assembly_name']}\n")
            if r['test_gene']:
                f.write(f"Test Gene: {r['test_gene']} -> {r['gene_result']}\n")
            f.write("-"*60 + "\n")
    
    print("\nResults saved to GENOME_TEST_RESULTS.txt")

if __name__ == '__main__':
    main()
