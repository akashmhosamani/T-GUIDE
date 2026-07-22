// Local CSV-based gene search — instant results, no network needed.
// CSV format: Gene_Symbol,Ensembl_ID,Chromosome,Start,End,Description

const GENOME_CSV = {
    'Homo_sapiens_GRCh38':                               'static/downloads/human_genes.csv',
    'Mus_musculus_GRCm39':                               'static/downloads/mouse_genes.csv',
    'Rat_rn6':                                           'static/downloads/rat_genes.csv',
    'Danio_rerio_GRCz11':                                'static/downloads/zebrafish_genes.csv',
    'Bos_taurus_bosTau9':                                'static/downloads/cow_genes.csv',
    'Sus_scrofa_susScr3':                                'static/downloads/pig_genes.csv',
    'Drosophila_melanogaster_BDGP6':                     'static/downloads/drosophila_genes.csv',
    'Caenorhabditis_elegans_ce11':                       'static/downloads/celegans_genes.csv',
    'Arabidopsis_thaliana_TAIR10':                       'static/downloads/arabidopsis_genes.csv',
    'Oryza_sativa_japonica_IRGSP-1':                     'static/downloads/rice_japonica_genes.csv',
    'Oryza_sativa_indica_ASM465v1':                      'static/downloads/rice_indica_genes.csv',
    'Zea_mays_Zm-B73-REFERENCE-NAM-5':                  'static/downloads/maize_genes.csv',
    'Triticum_aestivum_IWGSC':                           'static/downloads/wheat_genes.csv',
    'Sorghum_bicolor_Sorghum_bicolor_NCBIv3':            'static/downloads/sorghum_genes.csv',
    'Hordeum_vulgare_MorexV3_pseudomolecules_assembly':  'static/downloads/barley_genes.csv',
    'Solanum_lycopersicum_SL3':                          'static/downloads/tomato_genes.csv',
    'Solanum_tuberosum_SolTub_3':                        'static/downloads/potato_genes.csv',
    'Brassica_rapa_Brapa_1':                             'static/downloads/field_mustard_genes.csv',
    'Vigna_radiata_Vradiata_ver6':                       'static/downloads/mung_bean_genes.csv',
    'Setaria_viridis_Setaria_viridis_v2':                'static/downloads/foxtail_genes.csv',
    'Musa_acuminata_Musa_acuminata_v2':                  'static/downloads/banana_genes.csv',
    'Manihot_esculenta_M':                               'static/downloads/cassava_genes.csv',
    'Saccharomyces_cerevisiae_R64-1-1':                  'static/downloads/yeast_genes.csv',
    'Schizosaccharomyces_pombe':                         'static/downloads/schizosaccharomyces_pombe_genes.csv',
    'Magnaporthe_oryzae_MG8':                            'static/downloads/rice_blast_mg8_genes.csv',
    'Aspergillus_nidulans':                              'static/downloads/aspergillus_nidulans_genes.csv',
    'Candida_albicans':                                  'static/downloads/candida_albicans_genes.csv',
    'Neurospora_crassa':                                 'static/downloads/neurospora_crassa_genes.csv',
    'Fusarium_graminearum':                              'static/downloads/fusarium_graminearum_genes.csv',
    'Botrytis_cinerea':                                  'static/downloads/botrytis_cinerea_genes.csv',
    'Phytophthora_infestans_ASM14294v1':                 'static/downloads/potato_blight_genes.csv',
    'Escherichia_coli_K12_ASM584v2':                     'static/downloads/ecoli_k12_genes.csv',
    'Bacillus_subtilis_168':                             'static/downloads/bacillus_subtilis_genes.csv',
};

const _localGeneCache = {};

async function loadLocalGenes(genomeKey) {
    if (_localGeneCache[genomeKey] !== undefined) return _localGeneCache[genomeKey];
    const csvPath = GENOME_CSV[genomeKey];
    if (!csvPath) { _localGeneCache[genomeKey] = null; return null; }
    try {
        const response = await fetch(csvPath);
        if (!response.ok) { _localGeneCache[genomeKey] = null; return null; }
        const text = await response.text();
        const lines = text.split('\n');
        const genes = [];
        for (let i = 1; i < lines.length; i++) {
            const line = lines[i].trim();
            if (!line) continue;
            const parts = parseCSVLine(line);
            if (parts.length >= 2 && parts[0]) {
                genes.push({
                    symbol:      parts[0],
                    id:          parts[1] || '',
                    chromosome:  parts[2] || '',
                    start:       parseInt(parts[3]) || 0,
                    end:         parseInt(parts[4]) || 0,
                    description: parts[5] || '',
                    strand:      '+',
                    biotype:     'protein_coding'
                });
            }
        }
        _localGeneCache[genomeKey] = genes;
        return genes;
    } catch { _localGeneCache[genomeKey] = null; return null; }
}

function parseCSVLine(line) {
    const result = [];
    let current = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (ch === '"') {
            inQuotes = !inQuotes;
        } else if (ch === ',' && !inQuotes) {
            result.push(current.trim());
            current = '';
        } else {
            current += ch;
        }
    }
    result.push(current.trim());
    return result;
}

function searchLocalGenes(genes, query, limit = 15) {
    const q = query.toLowerCase();
    const startsWith = [];
    const symContains = [];
    const descContains = [];
    for (const gene of genes) {
        const sym = gene.symbol.toLowerCase();
        if (sym.startsWith(q)) {
            startsWith.push(gene);
        } else if (sym.includes(q)) {
            symContains.push(gene);
        } else {
            const desc = gene.description.toLowerCase();
            if (desc.includes(q)) descContains.push(gene);
        }
    }
    return [...startsWith, ...symContains, ...descContains].slice(0, limit);
}
