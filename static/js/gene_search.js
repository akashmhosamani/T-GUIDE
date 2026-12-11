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
    'Solanum_lycopersicum_SL4':                          'static/downloads/tomato_genes.csv',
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

// Exon/CDS structure for genomes Ensembl no longer serves, so the frontend can
// skip /overlap/id. Built from the same GFF3 the gene catalogue comes from.
const GENOME_STRUCTURE = {
    'Magnaporthe_oryzae_MG8': 'static/downloads/rice_blast_mg8_structure.json'
};

const _localGeneCache = {};
const _localStructureCache = {};

// gene ID -> {t: transcript, e: [[start, end], ...], c: [[start, end], ...]}
async function loadLocalStructure(genomeKey) {
    if (_localStructureCache[genomeKey] !== undefined) return _localStructureCache[genomeKey];
    const path = GENOME_STRUCTURE[genomeKey];
    if (!path) { _localStructureCache[genomeKey] = null; return null; }
    try {
        const response = await fetch(path);
        if (!response.ok) { _localStructureCache[genomeKey] = null; return null; }
        _localStructureCache[genomeKey] = await response.json();
    } catch { _localStructureCache[genomeKey] = null; }
    return _localStructureCache[genomeKey];
}

async function loadLocalGenes(genomeKey) {
    if (_localGeneCache[genomeKey] !== undefined) return _localGeneCache[genomeKey];
    const csvPath = GENOME_CSV[genomeKey];
    if (!csvPath) { _localGeneCache[genomeKey] = null; return null; }
    try {
        const response = await fetch(csvPath);
        if (!response.ok) { _localGeneCache[genomeKey] = null; return null; }
        const text = await response.text();
        const lines = text.split('\n');
        // Read columns by header name: the CSVs differ (most have 6 columns,
        // rice blast adds Strand, and Synonyms was appended later), so fixed
        // positions silently read the wrong field.
        const header = parseCSVLine((lines[0] || '').trim()).map(h => h.trim().toLowerCase());
        const col = name => header.indexOf(name);
        const iSym = col('gene_symbol'), iId = col('ensembl_id'), iChr = col('chromosome');
        const iStart = col('start'), iEnd = col('end'), iDesc = col('description');
        const iStrand = col('strand'), iSyn = col('synonyms');
        const at = (parts, i) => (i >= 0 ? (parts[i] || '') : '');
        const genes = [];
        for (let i = 1; i < lines.length; i++) {
            const line = lines[i].trim();
            if (!line) continue;
            const parts = parseCSVLine(line);
            if (parts.length >= 2 && parts[0]) {
                const syn = at(parts, iSyn);
                genes.push({
                    symbol:      at(parts, iSym),
                    id:          at(parts, iId),
                    chromosome:  at(parts, iChr),
                    start:       parseInt(at(parts, iStart)) || 0,
                    end:         parseInt(at(parts, iEnd)) || 0,
                    description: at(parts, iDesc),
                    synonyms:    syn ? syn.split('|').filter(Boolean) : [],
                    strand:      at(parts, iStrand) === '-' ? '-' : '+',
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

// Normalise an identifier for comparison: case, the 'gene-' prefix some
// assemblies carry, and a trailing version (.1/.3). Same rules as
// resolveGeneId() in script.js, so what the dropdown offers is what the
// search can actually resolve.
function normGeneKey(s) {
    return String(s || '').toLowerCase().replace(/^gene-/, '').replace(/\.\d+$/, '');
}

// Drop a leading two-letter species tag when it is followed by the rest of a
// symbol, so japonica's `OsITPK1` finds indica's `ITPK1` and the reverse.
// Only used as the last-resort tier, because `Os`/`At` can legitimately begin
// a symbol (`OSMADS`, `ATHB`).
function stripSpeciesTag(s) {
    const m = /^(os|at|zm|sl|st|hv|ta|sb|si|bn|br|gm|vr|me|ma|dr|hs|mm|rn|bt|ss|dm|ce|sc|sp|nc|ca|fg|bc|pi|an|ec|bs)(.{3,})$/.exec(s);
    return m ? m[2] : s;
}

/**
 * Rank local genes against a query, looking at the symbol, the stable ID, the
 * synonyms (NCBI aliases: rice OsCKX2 is stored as `Gn1a`, so "CKX2" only
 * matches through here) and finally the description.
 *
 * Tiers run best-first and a gene is only ever offered once.
 */
function searchLocalGenes(genes, query, limit = 15) {
    const raw = query.toLowerCase().trim();
    const q = normGeneKey(raw);
    if (!q) return [];
    const qBare = stripSpeciesTag(q);
    // Exact match on the name as typed, before any version stripping.
    // normGeneKey() removes a trailing `.3` to make Ensembl ids with and
    // without their version compare equal, but clone-style names end the
    // same way, so `F23H14.2` and `F23H14.8` collapse together. Matching
    // the literal string first keeps those apart.
    const rawKey = s => String(s || '').toLowerCase().replace(/^gene-/, '');
    const qRaw = rawKey(raw);

    // 0 exact-as-typed, 1 exact, 2 symbol^, 3 id/synonym^, 4 symbol*,
    // 5 id/synonym*, 6 species-tag-tolerant, 7 description*
    const tiers = [[], [], [], [], [], [], [], []];
    const seen = new Set();

    for (const gene of genes) {
        const sym = normGeneKey(gene.symbol);
        const id = normGeneKey(gene.id);
        const syns = (gene.synonyms || []).map(normGeneKey);
        // Which synonym matched, so the row can show "CKX2 -> Gn1a" and the
        // user can see why a gene they did not name by that symbol came back.
        let synIdx = -1;
        const findSyn = test => {
            synIdx = syns.findIndex(test);
            return synIdx >= 0;
        };
        // Same, over the untouched synonym strings rather than the
        // normalised ones, for the exact-as-typed tier.
        const findSyn2 = (list, test) => {
            synIdx = (list || []).findIndex(test);
            return synIdx >= 0;
        };

        let tier = -1;
        if (rawKey(gene.symbol) === qRaw || rawKey(gene.id) === qRaw) {
            tier = 0;
        } else if (findSyn2(gene.synonyms, s => rawKey(s) === qRaw)) {
            tier = 0;
        } else if (sym === q || id === q) {
            tier = 1;
        } else if (findSyn(s => s === q)) {
            tier = 1;
        } else if (sym.startsWith(q)) {
            tier = 2;
        } else if (id.startsWith(q)) {
            tier = 3;
        } else if (findSyn(s => s.startsWith(q))) {
            tier = 3;
        } else if (sym.includes(q)) {
            tier = 4;
        } else if (id.includes(q)) {
            tier = 5;
        } else if (findSyn(s => s.includes(q))) {
            tier = 5;
        } else if (qBare.length >= 3 && stripSpeciesTag(sym) === qBare) {
            tier = 6;
        } else if (qBare.length >= 3 && findSyn(s => stripSpeciesTag(s) === qBare)) {
            tier = 6;
        } else if (raw.length >= 3 && String(gene.description || '').toLowerCase().includes(raw)) {
            tier = 7;
        }

        if (tier >= 0 && !seen.has(gene.id)) {
            seen.add(gene.id);
            // A shallow copy: the gene objects are the cached CSV, and writing
            // matchedAlias onto them would leave it behind for later searches.
            tiers[tier].push(synIdx >= 0
                ? Object.assign({}, gene, { matchedAlias: gene.synonyms[synIdx] })
                : gene);
            // An exact hit is the answer; no point scanning 35,000 more rows
            // for a worse one once the list is already full of them.
            if (tiers[0].length >= limit) break;
        }
    }

    return [].concat(...tiers).slice(0, limit);
}
