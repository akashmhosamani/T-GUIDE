

// Backend API URL (Flask server)
// Empty string means "use the same host/port as the webpage"
// This works perfect for Unified Server (Flask serving Frontend) and Nginx Proxy
const API_BASE_URL = '';

// Ensembl REST APIs
// Note: As of 2024, Ensembl has unified all APIs - rest.ensembl.org now serves ALL species
// including plants, fungi, and bacteria. The old rest.ensembl.org has SSL issues.
const ENSEMBL_API_MAIN = 'https://rest.ensembl.org';

const GENOME_CONFIG = {
    // ==================== VERTEBRATES ====================
    'Homo_sapiens_GRCh38': {
        name: 'Human Homo_sapiens GCA_000001405',
        ensembl: 'homo_sapiens',
        api: ENSEMBL_API_MAIN,
        file: 'Homo_sapiens_GRCh38.2bit',
        chr_prefix: 'chr'
    },
    'Mus_musculus_GRCm39': {
        name: 'Mouse Mus_musculus GCA_000001635',
        ensembl: 'mus_musculus',
        api: ENSEMBL_API_MAIN,
        file: 'Mus_musculus_GRCm39.2bit',
        chr_prefix: 'chr'
    },
    'Danio_rerio_GRCz11': {
        name: 'Zebrafish Danio_rerio GCA_000002035',
        ensembl: 'danio_rerio',
        api: ENSEMBL_API_MAIN,
        file: 'Danio_rerio_GRCz11.2bit',
        chr_prefix: ''
    },
    'Rat_rn6': {
        name: 'Rat Rattus_norvegicus GCA_036323735',
        ensembl: 'rattus_norvegicus',
        api: ENSEMBL_API_MAIN,
        file: 'Rat_rn6.2bit',
        chr_prefix: ''
    },
    'Gallus_gallus_galGal6': {
        name: 'Chicken Gallus_gallus GCA_016699485',
        ensembl: 'gallus_gallus',
        api: ENSEMBL_API_MAIN,
        file: 'Gallus_gallus_galGal6.2bit',
        chr_prefix: ''
    },
    'Bos_taurus_bosTau9': {
        name: 'Cow Bos_taurus GCA_002263795',
        ensembl: 'bos_taurus',
        api: ENSEMBL_API_MAIN,
        file: 'Bos_taurus_bosTau9.2bit',
        chr_prefix: ''
    },
    'Sus_scrofa_susScr3': {
        name: 'Pig Sus_scrofa GCA_000003025',
        ensembl: 'sus_scrofa',
        api: ENSEMBL_API_MAIN,
        file: 'Sus_scrofa_susScr3.2bit',
        chr_prefix: ''
    },
    'Drosophila_melanogaster_BDGP6': {
        name: 'Fruit_Fly Drosophila_melanogaster GCA_000001215',
        ensembl: 'drosophila_melanogaster',
        api: ENSEMBL_API_MAIN,
        file: 'Drosophila_melanogaster_BDGP6.2bit',
        chr_prefix: ''
    },
    'Caenorhabditis_elegans_ce11': {
        name: 'Roundworm Caenorhabditis_elegans GCA_000002985',
        ensembl: 'caenorhabditis_elegans',
        api: ENSEMBL_API_MAIN,
        file: 'Caenorhabditis_elegans_ce11.2bit',
        chr_prefix: ''
    },

    // ==================== PLANTS ====================
    'Arabidopsis_thaliana_TAIR10': {
        name: 'Thale_Cress Arabidopsis_thaliana GCA_000001735',
        ensembl: 'arabidopsis_thaliana',
        api: ENSEMBL_API_MAIN,
        file: 'Arabidopsis_thaliana_TAIR10.2bit',
        chr_prefix: ''
    },
    'Oryza_sativa_japonica_IRGSP-1': {
        name: 'Rice_Japonica Oryza_sativa GCA_001433935',
        ensembl: 'oryza_sativa',
        api: ENSEMBL_API_MAIN,
        file: 'Oryza_sativa_japonica_IRGSP-1.2bit',
        chr_prefix: ''
    },
    'Oryza_sativa_indica_ASM465v1': {
        name: 'Rice_Indica Oryza_indica GCA_000004655',
        ensembl: 'oryza_indica',
        api: ENSEMBL_API_MAIN,
        file: 'Oryza_sativa_indica_ASM465v1.2bit',
        chr_prefix: ''
    },
    'Zea_mays_Zm-B73-REFERENCE-NAM-5': {
        name: 'Maize Zea_mays GCA_902167145',
        ensembl: 'zea_mays',
        api: ENSEMBL_API_MAIN,
        file: 'Zea_mays_Zm-B73-REFERENCE-NAM-5.2bit',
        chr_prefix: ''
    },
    'Triticum_aestivum_IWGSC': {
        name: 'Wheat Triticum_aestivum GCA_900519105',
        ensembl: 'triticum_aestivum',
        api: ENSEMBL_API_MAIN,
        file: 'Triticum_aestivum_IWGSC.2bit',
        chr_prefix: ''
    },
    'Glycine_max_Glycine_max_v2': {
        name: 'Soybean Glycine_max GCA_000004515',
        ensembl: 'glycine_max',
        api: ENSEMBL_API_MAIN,
        file: 'Glycine_max_Glycine_max_v2.2bit',
        chr_prefix: ''
    },
    'Sorghum_bicolor_Sorghum_bicolor_NCBIv3': {
        name: 'Sorghum Sorghum_bicolor GCA_000003195',
        ensembl: 'sorghum_bicolor',
        api: ENSEMBL_API_MAIN,
        file: 'Sorghum_bicolor_Sorghum_bicolor_NCBIv3.2bit',
        chr_prefix: ''
    },
    'Hordeum_vulgare_MorexV3_pseudomolecules_assembly': {
        name: 'Barley Hordeum_vulgare GCA_904849725',
        ensembl: 'hordeum_vulgare',
        api: ENSEMBL_API_MAIN,
        file: 'Hordeum_vulgare_MorexV3_pseudomolecules_assembly.2bit',
        chr_prefix: ''
    },
    'Solanum_lycopersicum_SL3': {
        name: 'Tomato Solanum_lycopersicum GCA_000188115',
        ensembl: 'solanum_lycopersicum',
        api: ENSEMBL_API_MAIN,
        file: 'Solanum_lycopersicum_SL3.2bit',
        chr_prefix: ''
    },
    'Solanum_tuberosum_SolTub_3': {
        name: 'Potato Solanum_tuberosum GCA_000226075',
        ensembl: 'solanum_tuberosum',
        api: ENSEMBL_API_MAIN,
        file: 'Solanum_tuberosum_SolTub_3.2bit',
        chr_prefix: ''
    },
    'Brassica_napus_AST_PRJEB5043_v1': {
        name: 'Rapeseed Brassica_napus GCA_000686985',
        ensembl: 'brassica_napus',
        api: ENSEMBL_API_MAIN,
        file: 'Brassica_napus_AST_PRJEB5043_v1.2bit',
        chr_prefix: ''
    },
    'Brassica_rapa_Brapa_1': {
        name: 'Field_Mustard Brassica_rapa GCA_000309985',
        ensembl: 'brassica_rapa',
        api: ENSEMBL_API_MAIN,
        file: 'Brassica_rapa_Brapa_1.2bit',
        chr_prefix: ''
    },
    'Vigna_radiata_Vradiata_ver6': {
        name: 'Mung_Bean Vigna_radiata GCA_000741045',
        ensembl: 'vigna_radiata',
        api: ENSEMBL_API_MAIN,
        file: 'Vigna_radiata_Vradiata_ver6.2bit',
        chr_prefix: ''
    },
    'Setaria_viridis_Setaria_viridis_v2': {
        name: 'Green_Foxtail Setaria_viridis GCA_000347855',
        ensembl: 'setaria_viridis',
        api: ENSEMBL_API_MAIN,
        file: 'Setaria_viridis_Setaria_viridis_v2.2bit',
        chr_prefix: ''
    },
    'Musa_acuminata_Musa_acuminata_v2': {
        name: 'Banana Musa_acuminata GCA_000313855',
        ensembl: 'musa_acuminata',
        api: ENSEMBL_API_MAIN,
        file: 'Musa_acuminata_Musa_acuminata_v2.2bit',
        chr_prefix: ''
    },
    'Manihot_esculenta_M': {
        name: 'Cassava Manihot_esculenta GCA_001659605',
        ensembl: 'manihot_esculenta',
        api: ENSEMBL_API_MAIN,
        file: 'Manihot_esculenta_M.2bit',
        chr_prefix: ''
    },

    // ==================== FUNGI ====================
    'Saccharomyces_cerevisiae_R64-1-1': {
        name: 'Yeast Saccharomyces_cerevisiae GCA_000146045',
        ensembl: 'saccharomyces_cerevisiae',
        api: ENSEMBL_API_MAIN,
        file: 'Saccharomyces_cerevisiae_R64-1-1.2bit',
        chr_prefix: ''
    },
    'Schizosaccharomyces_pombe': {
        name: 'Fission_Yeast Schizosaccharomyces_pombe GCA_000002945',
        ensembl: 'schizosaccharomyces_pombe',
        api: ENSEMBL_API_MAIN,
        file: 'Schizosaccharomyces_pombe.2bit',
        chr_prefix: ''
    },
    'Magnaporthe_oryzae_MG8': {
        name: 'Rice_Blast Pyricularia_oryzae GCA_000002495',
        ensembl: 'pyricularia_oryzae',
        api: ENSEMBL_API_MAIN,
        file: 'Magnaporthe_oryzae_MG8.2bit',
        chr_prefix: ''
    },
    'Aspergillus_nidulans': {
        name: 'Aspergillus_nidulans GCA_000011425',
        ensembl: 'aspergillus_nidulans',
        api: ENSEMBL_API_MAIN,
        file: 'Aspergillus_nidulans.2bit',
        chr_prefix: ''
    },
    'Candida_albicans': {
        name: 'Candida_albicans GCA_000182965',
        ensembl: 'candida_albicans',
        api: ENSEMBL_API_MAIN,
        file: 'Candida_albicans.2bit',
        chr_prefix: ''
    },
    'Neurospora_crassa': {
        name: 'Neurospora_crassa GCA_000182925',
        ensembl: 'neurospora_crassa',
        api: ENSEMBL_API_MAIN,
        file: 'Neurospora_crassa.2bit',
        chr_prefix: ''
    },
    'Fusarium_graminearum': {
        name: 'Fusarium_graminearum GCA_900044135',
        ensembl: 'fusarium_graminearum',
        api: ENSEMBL_API_MAIN,
        file: 'Fusarium_graminearum.2bit',
        chr_prefix: ''
    },
    'Botrytis_cinerea': {
        name: 'Botrytis_cinerea GCA_000832945',
        ensembl: 'botrytis_cinerea',
        api: ENSEMBL_API_MAIN,
        file: 'Botrytis_cinerea.2bit',
        chr_prefix: ''
    },

    // ==================== PROTISTS ====================
    'Phytophthora_infestans_ASM14294v1': {
        name: 'Potato_Blight Phytophthora_infestans GCA_000142945',
        ensembl: 'phytophthora_infestans',
        api: ENSEMBL_API_MAIN,
        file: 'Phytophthora_infestans_ASM14294v1.2bit',
        chr_prefix: ''
    },

    // ==================== BACTERIA ====================
    'Escherichia_coli_K12_ASM584v2': {
        name: 'E_coli Escherichia_coli GCA_000005845',
        ensembl: 'escherichia_coli_str_k_12_substr_mg1655_gca_000005845',
        api: ENSEMBL_API_MAIN,
        file: 'Escherichia_coli_K12_ASM584v2.2bit',
        chr_prefix: ''
    },
    'Bacillus_subtilis_168': {
        name: 'Bacillus_subtilis GCA_000009045',
        ensembl: 'bacillus_subtilis_subsp_subtilis_str_168_gca_000009045',
        api: ENSEMBL_API_MAIN,
        file: 'Bacillus_subtilis_168.2bit',
        chr_prefix: ''
    }
};

// Fallback if needed
const ENSEMBL_API = ENSEMBL_API_MAIN;

// Protein Configuration
const PROTEIN_CONFIG = {
    'cas9': {
        name: 'SpCas9',
        pamSequence: 'NGG',
        pamLen: 3,
        spacerLen: 20,
        pamOrientation: '3prime',
        guidesInCDSOnly: true
    },
    'tnpb_isefa4': { name: 'TnpB ISEfa4', organism: 'Enterococcus faecium', pamSequence: 'TTTA', pamLen: 4, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_isas2': { name: 'TnpB ISAs26', organism: 'Aeromonas salmonicida', pamSequence: 'CCAT', pamLen: 4, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_iscpe2': { name: 'TnpB ISCpe2', organism: 'Clostridium perfringens', pamSequence: 'TTTAT', pamLen: 5, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_ismma22': { name: 'TnpB ISMma22', organism: 'Methanosarcina mazei', pamSequence: 'TTTAG', pamLen: 5, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_isbce3': { name: 'TnpB ISBce3', organism: 'Bacillus cereus', pamSequence: 'TTAC', pamLen: 4, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_isbh16': { name: 'TnpB ISBth16', organism: 'Bacillus thuringiensis', pamSequence: 'TTTA', pamLen: 4, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_isaeme8': { name: 'TnpB ISAeme8', organism: 'Aeromonas media', pamSequence: 'TTAG', pamLen: 4, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_is605': { name: 'TnpB IS605', organism: 'Helicobacter pylori', pamSequence: 'TTTAA', pamLen: 5, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_istfu1': { name: 'TnpB ISTfu1', organism: 'Thermobifida fusca', pamSequence: 'TGAT', pamLen: 4, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_iscco1': { name: 'TnpB ISCco1', organism: 'Campylobacter coli', pamSequence: 'TTAT', pamLen: 4, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_isljo5': { name: 'TnpB ISLjo5', organism: 'Lactobacillus johnsonii', pamSequence: 'TTTAA', pamLen: 5, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_issco1': { name: 'TnpB ISSto1', organism: 'Sulfurisphaera tokodaii', pamSequence: 'TGAC', pamLen: 4, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_issoc3': { name: 'TnpB ISSoc3', organism: 'Synechococcus sp.', pamSequence: 'CCAT', pamLen: 4, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_istel2': { name: 'TnpB ISTel2', organism: 'Thermosynechococcus elongatus', pamSequence: 'TGAC', pamLen: 4, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_isis2': { name: 'TnpB ISSis2', organism: 'Sulfolobus islandicus', pamSequence: 'TGAC', pamLen: 4, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_ischt1': { name: 'TnpB ISCbt1', organism: 'Clostridium botulinum', pamSequence: 'TTAC', pamLen: 4, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_isnsp3': { name: 'TnpB ISNsp3', organism: 'Nostoc sp.', pamSequence: 'TTAC', pamLen: 4, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_ismac7': { name: 'TnpB ISMac7', organism: 'Methanosarcina acetivorans', pamSequence: 'TTTAT', pamLen: 5, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_ishp608': { name: 'TnpB ISHp608', organism: 'Helicobacter pylori', pamSequence: 'TTAC', pamLen: 4, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_ishma12': { name: 'TnpB ISHma12', organism: 'Haloarcula marismortui', pamSequence: 'TTTAG', pamLen: 5, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_isclte2': { name: 'TnpB ISClte2', organism: 'Clostridium tetani', pamSequence: 'TTTAC', pamLen: 5, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_issen1': { name: 'TnpB ISSen6', organism: 'Salmonella enterica', pamSequence: 'CCAT', pamLen: 4, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_is606': { name: 'TnpB IS606', organism: 'Helicobacter pylori', pamSequence: 'TTTAT', pamLen: 5, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_ismba17': { name: 'TnpB ISMba17', organism: 'Methanosarcina barkeri', pamSequence: 'TTTAT', pamLen: 5, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_iskpn69': { name: 'TnpB ISKpn69', organism: 'Klebsiella pneumoniae', pamSequence: 'CCAT', pamLen: 4, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_iscsa5': { name: 'TnpB ISCsa5', organism: 'Caldicellulosiruptor saccharolyticus', pamSequence: 'TTTTA', pamLen: 5, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_ishwa17': { name: 'TnpB ISHwa17', organism: 'Haloquadratum walsbyi', pamSequence: 'TCTA', pamLen: 4, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_isman18': { name: 'TnpB ISNamo18', organism: 'Natronomonas moolapensis', pamSequence: 'TGAT', pamLen: 4, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_iscbt2': { name: 'TnpB ISCbt2', organism: 'Clostridium botulinum', pamSequence: 'TACAT', pamLen: 5, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_isdge10': { name: 'TnpB ISDge10', organism: 'Deinococcus geothermalis', pamSequence: 'TTAT', pamLen: 4, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_isec41': { name: 'TnpB ISEc41', organism: 'Escherichia coli', pamSequence: 'CCAT', pamLen: 4, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_isnsp2': { name: 'TnpB ISNsp2', organism: 'Nostoc sp.', pamSequence: 'TTAC', pamLen: 4, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_isror9': { name: 'TnpB ISRor9', organism: 'Raoultella ornithinolytica', pamSequence: 'TTAA', pamLen: 4, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_isaba30': { name: 'TnpB ISAba30', organism: 'Acinetobacter baumannii', pamSequence: 'TGAC', pamLen: 4, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_iscysp13': { name: 'TnpB ISCysp13', organism: 'Cyanothece sp.', pamSequence: 'TGAA', pamLen: 4, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_ismmu1': { name: 'TnpB ISMmu1', organism: 'Mitsuokella multacida', pamSequence: 'TTCAA', pamLen: 5, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_isnsp7': { name: 'TnpB ISNsp7', organism: 'Nostoc sp. NIES-4103', pamSequence: 'TTAG', pamLen: 4, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_isaam1_ttaa': { name: 'TnpB ISAam1', organism: 'Anoxybacillus amylolyticus', pamSequence: 'TTTAA', pamLen: 5, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_istva1': { name: 'TnpB ISTva1', organism: 'Trichormus variabilis NIES-23', pamSequence: 'TTGAT', pamLen: 5, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_isclsp11': { name: 'TnpB ISClsp11', organism: 'Clostridium sp. Marseille-P7770', pamSequence: 'TTAA', pamLen: 4, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_isymu1': { name: 'TnpB ISYmu1', organism: 'Youngiibacter multivorans', pamSequence: 'TTGAT', pamLen: 5, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_isvga2': { name: 'TnpB ISVgsp2', organism: 'Vagococcus sp. BWB3-3', pamSequence: 'TTAT', pamLen: 4, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_isbsp10': { name: 'TnpB ISBsp10', organism: 'Bacillus sp. FJAT-49711', pamSequence: 'TTTAT', pamLen: 5, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_iscath1': { name: 'TnpB ISCath1', organism: 'Caldibacillus thermoamylovorans', pamSequence: 'TTTAT', pamLen: 5, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_iscysp1': { name: 'TnpB ISCytsp1', organism: 'Cytobacillus sp. CY-G', pamSequence: 'TTTAA', pamLen: 5, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_iscvi1': { name: 'TnpB ISCvi1', organism: 'Clostridium vitabionis', pamSequence: 'TTAT', pamLen: 4, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_iscvi2': { name: 'TnpB ISCvi2', organism: 'Clostridium vitabionis', pamSequence: 'TTTAA', pamLen: 5, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_isaep0': { name: 'TnpB ISAepa1', organism: 'Aeribacillus pallidus', pamSequence: 'TTAA', pamLen: 4, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_isviha1': { name: 'TnpB ISViha1', organism: 'Virgibacillus halodenitrificans', pamSequence: 'TTAT', pamLen: 4, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_iscno2': { name: 'TnpB ISCno2', organism: 'Clostridium novyi', pamSequence: 'TTTAA', pamLen: 5, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true },
    'tnpb_isdra2': { name: 'TnpB ISDra2', organism: 'Deinococcus radiodurans', pamSequence: 'TTGAT', pamLen: 5, spacerLen: 20, pamOrientation: '5prime', guidesInCDSOnly: true }
};

// Example genes for each genome (for placeholder hints)
const GENOME_EXAMPLES = {
    'Homo_sapiens_GRCh38': { examples: ['TP53', 'BRCA1', 'EGFR', 'MYC', 'KRAS'], placeholder: 'e.g., TP53, BRCA1, EGFR' },
    'Mus_musculus_GRCm39': { examples: ['Trp53', 'Brca1', 'Egfr', 'Myc'], placeholder: 'e.g., Trp53, Brca1, Egfr' },
    'Danio_rerio_GRCz11': { examples: ['tp53', 'brca1', 'egfra', 'myca'], placeholder: 'e.g., tp53, brca1, egfra' },
    'Drosophila_melanogaster_BDGP6': { examples: ['p53', 'brca2', 'Egfr', 'Myc'], placeholder: 'e.g., p53, Egfr, Myc' },
    'Arabidopsis_thaliana_TAIR10': { examples: ['FLC', 'CO', 'FT', 'AG', 'AT1G01010'], placeholder: 'e.g., FLC, CO, FT, AT1G01010' },
    'Oryza_sativa_japonica_IRGSP-1': { examples: ['OsACT1', 'Hd1', 'Hd3a', 'GW2'], placeholder: 'e.g., OsACT1, Hd1, GW2' },
    'Oryza_sativa_indica_ASM465v1': { examples: ['OsACT1', 'Hd1', 'GW2'], placeholder: 'e.g., OsACT1, Hd1, GW2' },
    'Zea_mays_Zm-B73-REFERENCE-NAM-5': { examples: ['TB1', 'RA1', 'TGA1', 'ZmACT1'], placeholder: 'e.g., TB1, RA1, TGA1' },
    'Triticum_aestivum_IWGSC': { examples: ['TaGW2', 'VRN1', 'PPD1'], placeholder: 'e.g., TaGW2, VRN1, PPD1' },
    'Glycine_max_Glycine_max_v2': { examples: ['GmACT11', 'E1', 'E2'], placeholder: 'e.g., GmACT11, E1, E2' },
    'Sorghum_bicolor_Sorghum_bicolor_NCBIv3': { examples: ['SbACT', 'Ma1', 'Dw3'], placeholder: 'e.g., SbACT, Ma1, Dw3' },
    'Hordeum_vulgare_MorexV3_pseudomolecules_assembly': { examples: ['PPD-H1', 'VRN-H1'], placeholder: 'e.g., PPD-H1, VRN-H1' },
    'Solanum_lycopersicum_SL3': { examples: ['SlACT', 'SP', 'PSY1', 'RIN'], placeholder: 'e.g., SP, PSY1, RIN' },
    'Solanum_tuberosum_SolTub_3': { examples: ['StACT', 'StSP5G'], placeholder: 'e.g., StACT, StSP5G' },
    'Brassica_napus_AST_PRJEB5043_v1': { examples: ['BnACT', 'BnFLC'], placeholder: 'e.g., BnACT, BnFLC' },
    'Brassica_rapa_Brapa_1': { examples: ['BrACT', 'BrFLC1'], placeholder: 'e.g., BrACT, BrFLC1' },
    'Vigna_radiata_Vradiata_ver6': { examples: ['VrACT'], placeholder: 'e.g., VrACT' },
    'Setaria_viridis_Setaria_viridis_v2': { examples: ['SvACT'], placeholder: 'e.g., SvACT' },
    'Musa_acuminata_Musa_acuminata_v2': { examples: ['MaACT'], placeholder: 'e.g., MaACT' },
    'Manihot_esculenta_M': { examples: ['MeACT'], placeholder: 'e.g., MeACT' },
    'Saccharomyces_cerevisiae_R64-1-1': { examples: ['GAL4', 'HIS3', 'URA3', 'LEU2', 'TRP1'], placeholder: 'e.g., GAL4, HIS3, URA3' },
    'Magnaporthe_oryzae_MG8': { examples: ['MoACT', 'MoPWL2'], placeholder: 'e.g., MoACT, MoPWL2' },
    'Phytophthora_infestans_ASM14294v1': { examples: ['PiACT', 'PiAVR3a'], placeholder: 'e.g., PiACT, PiAVR3a' },
    'Escherichia_coli_K12_ASM584v2': { examples: ['lacZ', 'recA', 'dnaA', 'rpoB'], placeholder: 'e.g., lacZ, recA, dnaA' }
};

// Autocomplete state
let autocompleteTimeout = null;
let autocompleteCache = {};

// Search genes — local CSV first (instant), Ensembl API fallback
async function searchGenesAutocomplete(query) {
    if (!query || query.length < 2) return [];

    const cacheKey = `${currentGenome}:${query.toLowerCase()}`;
    if (autocompleteCache[cacheKey]) return autocompleteCache[cacheKey];

    // Local CSV search: instant, case-insensitive, matches symbol + description
    const localGenes = await loadLocalGenes(currentGenome);
    if (localGenes) {
        const results = searchLocalGenes(localGenes, query, 8);
        autocompleteCache[cacheKey] = results;
        return results;
    }

    // Fallback to Ensembl API for species without a local CSV
    const genomeConfig = GENOME_CONFIG[currentGenome];
    const species = genomeConfig.ensembl;
    const apiBase = genomeConfig.api || ENSEMBL_API_MAIN;
    try {
        const encoded = encodeURIComponent(query);
        const [symRes, textRes] = await Promise.allSettled([
            fetch(`${apiBase}/xrefs/symbol/${species}/${encoded}?content-type=application/json`).then(r => r.ok ? r.json() : []),
            fetch(`${apiBase}/xrefs/symbol/${species}/${encodeURIComponent(query.toUpperCase())}?content-type=application/json`).then(r => r.ok ? r.json() : [])
        ]);
        const ids = new Set();
        for (const r of [symRes, textRes]) {
            for (const item of (r.value || [])) {
                if (item.type === 'gene') ids.add(item.id);
            }
        }
        if (ids.size === 0) { autocompleteCache[cacheKey] = []; return []; }
        const detailRes = await fetch(`${apiBase}/lookup/id`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ids: [...ids].slice(0, 8) })
        });
        if (!detailRes.ok) { autocompleteCache[cacheKey] = []; return []; }
        const details = await detailRes.json();
        const results = Object.values(details).map(d => ({
            id: d.id,
            symbol: d.display_name || d.id,
            description: d.description ? d.description.split('[')[0].trim() : '',
            biotype: d.biotype || ''
        }));
        autocompleteCache[cacheKey] = results;
        return results;
    } catch { return []; }
}

// Update placeholder based on selected genome
function updateGenePlaceholder() {
    const geneInput = document.getElementById('geneInput');
    if (geneInput) {
        const examples = GENOME_EXAMPLES[currentGenome];
        geneInput.placeholder = examples ? examples.placeholder : 'Enter gene symbol';
    }
}

// Show autocomplete dropdown
function showAutocompleteDropdown(results) {
    let dropdown = document.getElementById('geneAutocomplete');
    if (!dropdown) return;

    if (results.length === 0) {
        dropdown.style.display = 'none';
        return;
    }

    dropdown.innerHTML = results.map(gene => `
        <div class="autocomplete-item" onclick="selectAutocompleteGene('${gene.symbol}')">
            <span class="gene-symbol">${gene.symbol}</span>
            <span class="gene-id">${gene.id}</span>
            ${gene.description ? `<span class="gene-desc">${gene.description.substring(0, 60)}${gene.description.length > 60 ? '...' : ''}</span>` : ''}
        </div>
    `).join('');

    dropdown.style.display = 'block';
}

// Select gene from autocomplete
function selectAutocompleteGene(symbol) {
    const geneInput = document.getElementById('geneInput');
    if (geneInput) {
        geneInput.value = symbol;
    }
    const dropdown = document.getElementById('geneAutocomplete');
    if (dropdown) {
        dropdown.style.display = 'none';
    }
}

// Hide autocomplete on click outside
document.addEventListener('click', function (e) {
    const dropdown = document.getElementById('geneAutocomplete');
    const geneInput = document.getElementById('geneInput');
    if (dropdown && geneInput && !dropdown.contains(e.target) && e.target !== geneInput) {
        dropdown.style.display = 'none';
    }
});

// Handle gene input change with debouncing for autocomplete
function handleGeneInputChange(value) {
    if (autocompleteTimeout) {
        clearTimeout(autocompleteTimeout);
    }

    const dropdown = document.getElementById('geneAutocomplete');

    if (!value || value.length < 2) {
        if (dropdown) dropdown.style.display = 'none';
        return;
    }

    // If the CSV is already in memory, search and show instantly — no debounce needed
    const cachedData = _localGeneCache[currentGenome];
    if (Array.isArray(cachedData)) {
        showAutocompleteDropdown(searchLocalGenes(cachedData, value, 8));
        return;
    }

    // CSV not yet loaded — show loading and fetch with a short debounce
    if (dropdown) {
        dropdown.innerHTML = '<div class="autocomplete-loading">Loading genes...</div>';
        dropdown.style.display = 'block';
    }

    autocompleteTimeout = setTimeout(async () => {
        const results = await searchGenesAutocomplete(value);
        showAutocompleteDropdown(results);
    }, 200);
}

// Note: GENOME_CONFIG is now unified at the top of the file (lines 5-40)
// This duplicate declaration was removed - it was overwriting the correct API endpoints

let currentProtein = 'cas9';
let currentGenome = 'Homo_sapiens_GRCh38';
let currentInputMode = 'gene'; // 'gene', 'sequence', or 'ncbi'

const MAX_SEQUENCE_LENGTH = 500000; // 500kb limit

// Switch between Gene Symbol, Paste Sequence, and NCBI Accession input modes
function switchInputMode(mode) {
    currentInputMode = mode;
    const geneSection = document.getElementById('geneInputSection');
    const seqSection = document.getElementById('seqInputSection');
    const ncbiSection = document.getElementById('ncbiInputSection');

    // Hide all sections first
    geneSection.style.display = 'none';
    seqSection.style.display = 'none';
    if (ncbiSection) ncbiSection.style.display = 'none';

    // Show the selected section
    if (mode === 'gene') {
        geneSection.style.display = 'block';
    } else if (mode === 'sequence') {
        seqSection.style.display = 'block';
    } else if (mode === 'ncbi') {
        if (ncbiSection) ncbiSection.style.display = 'block';
    }
}

// Fetch sequence from NCBI by accession number (direct client-side call)
async function fetchNCBI() {
    const accessionInput = document.getElementById('ncbiAccession');
    const statusDiv = document.getElementById('ncbiStatus');
    const seqTextarea = document.getElementById('ncbiSeqInput');
    const fetchBtn = document.getElementById('fetchBtnText');
    const fetchLoader = document.getElementById('fetchLoader');

    const accession = accessionInput.value.trim();

    if (!accession) {
        statusDiv.innerHTML = '<span class="error-text">Please enter an accession number</span>';
        return;
    }

    // Show loading state
    fetchBtn.style.display = 'none';
    fetchLoader.style.display = 'inline-block';
    statusDiv.innerHTML = '<span class="loading-text">Fetching from NCBI...</span>';
    seqTextarea.value = '';
    updateNCBISeqStats();

    try {
        // NCBI E-utilities API - supports CORS
        const ncbiUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=nuccore&id=${encodeURIComponent(accession)}&rettype=fasta&retmode=text`;

        const response = await fetch(ncbiUrl);

        if (!response.ok) {
            if (response.status === 400 || response.status === 404) {
                statusDiv.innerHTML = `<span class="error-text">✗ Accession not found: ${accession}</span>`;
            } else {
                statusDiv.innerHTML = `<span class="error-text">✗ NCBI error: ${response.status}</span>`;
            }
            return;
        }

        const fastaContent = await response.text();

        // Check if we got valid FASTA
        if (!fastaContent || !fastaContent.startsWith('>')) {
            statusDiv.innerHTML = `<span class="error-text">✗ No sequence found for: ${accession}</span>`;
            return;
        }

        // Parse FASTA
        const lines = fastaContent.trim().split('\n');
        const description = lines[0].substring(1).trim(); // Remove '>'
        const sequence = lines.slice(1).join('').replace(/\s/g, '').toUpperCase();

        // Check 500kb limit
        if (sequence.length > MAX_SEQUENCE_LENGTH) {
            statusDiv.innerHTML = `<span class="error-text">✗ Sequence too long: ${sequence.length.toLocaleString()} bp (max 500,000 bp)</span>`;
            return;
        }

        // Success! Include FASTA header for context
        const fastaWithHeader = `>${description}\n${sequence}`;
        seqTextarea.value = fastaWithHeader;
        seqTextarea.readOnly = false; // Allow editing
        // Store description separately for use in job submission
        seqTextarea.dataset.ncbiDescription = description;
        const shortDesc = description.length > 60 ? description.substring(0, 60) + '...' : description;
        statusDiv.innerHTML = `<span class="success-text">✓ ${shortDesc} (${sequence.length.toLocaleString()} bp)</span>`;
        updateNCBISeqStats();

    } catch (error) {
        console.error('NCBI fetch error:', error);
        statusDiv.innerHTML = `<span class="error-text">✗ Failed to fetch from NCBI. Check your internet connection.</span>`;
    } finally {
        fetchBtn.style.display = 'inline';
        fetchLoader.style.display = 'none';
    }
}

// Update stats for NCBI fetched sequence
function updateNCBISeqStats() {
    const seqInput = document.getElementById('ncbiSeqInput');
    const statsDiv = document.getElementById('ncbiSeqStats');

    if (!seqInput || !statsDiv) return;

    const seq = seqInput.value.replace(/[^ACGTNacgtn]/g, '').toUpperCase();
    const length = seq.length;
    const gcCount = (seq.match(/[GC]/g) || []).length;
    const gcPercent = length > 0 ? ((gcCount / length) * 100).toFixed(1) : 0;

    let lengthClass = '';
    if (length > MAX_SEQUENCE_LENGTH) {
        lengthClass = 'error-text';
    }

    statsDiv.innerHTML = `Length: <span class="${lengthClass}">${length.toLocaleString()} bp</span> | GC: ${gcPercent}%`;
}


// ========== Configuration Constants ========== 

// SVG Dimensions
const BROWSER_HEIGHT = 380; // Reduced height without title/info bars
const TITLE_BAR_HEIGHT = 35;
const INFO_BAR_HEIGHT = 35;

// Track Heights
const SEQUENCE_TRACK_HEIGHT = 50;
const GENE_TRACK_HEIGHT = 80; // Increased from 60
const GUIDE_TRACK_HEIGHT = 60;

// Gene Structure
const CDS_BOX_HEIGHT = 30; // Increased from 16
const UTR_BOX_HEIGHT = 16; // Increased from 8
const INTRON_LINE_WIDTH = 4; // Increased from 2

// Thresholds & Limits
const MAX_BP_FOR_SEQUENCE_VIEW = 2000;
const POLY_T_THRESHOLD = 4;
const OPTIMAL_GC_MIN = 40;
const OPTIMAL_GC_MAX = 60;

// Browser state
let browserState = {
    sequence: '',
    guides: [],
    exons: [],
    geneStart: 0,
    geneEnd: 0,
    viewStart: 0,
    viewEnd: 0,
    zoom: 1,
    svg: null,
    isDragging: false,
    dragStartX: 0,
    dragStartView: 0,
    selectedGuide: null,
    geneInfo: null,  // Store gene info for strand reference
    geneStrand: '+', // Store gene strand from API
    renderPending: false, // Flag to prevent multiple simultaneous renders
    lastRenderTime: 0  // Track last render for throttling
};

const SVG_NS = 'http://www.w3.org/2000/svg';

// Helper function to create SVG elements
function createSVGElement(type, attrs) {
    const el = document.createElementNS(SVG_NS, type);
    for (const [key, value] of Object.entries(attrs)) {
        el.setAttribute(key, value);
    }
    return el;
}

// ============================================================ 
// JOB SYSTEM - Frontend
// ============================================================ 

let currentJobId = null;
let isJobView = false;

// Check if we're on a job page on load
window.addEventListener('DOMContentLoaded', () => {
    // Initialize genome-specific placeholder
    updateGenePlaceholder();

    // Pre-warm gene CSV for the default genome so first keystroke is instant
    loadLocalGenes(currentGenome);

    // Update placeholder when genome changes
    const genomeSelect = document.getElementById('genomeSelect');
    if (genomeSelect) {
        genomeSelect.addEventListener('change', () => {
            currentGenome = genomeSelect.value;
            updateGenePlaceholder();
            autocompleteCache = {};
            // Pre-warm CSV for the newly selected genome in the background
            loadLocalGenes(currentGenome);
        });
    }

    // Check for gene/genome URL parameters (from Gene Browser redirect)
    const urlParams = new URLSearchParams(window.location.search);
    const geneParam = urlParams.get('gene');
    const genomeParam = urlParams.get('genome');

    if (genomeParam && genomeSelect && GENOME_CONFIG[genomeParam]) {
        genomeSelect.value = genomeParam;
        currentGenome = genomeParam;
        updateGenePlaceholder();
    }

    if (geneParam) {
        const geneInput = document.getElementById('geneInput');
        if (geneInput) {
            geneInput.value = geneParam;
            // Clear URL parameters after pre-filling
            window.history.replaceState({}, '', window.location.pathname);
        }
    }

    checkJobRoute();
});

function checkJobRoute() {
    // Priority 1: Check query parameters (works for file:// and server)
    const urlParams = new URLSearchParams(window.location.search);
    const queryJobId = urlParams.get('jobId');

    // Priority 2: Check URL path (works for server /job/tnpb_xxx)
    const path = window.location.pathname;
    const jobMatch = path.match(/\/job\/(tnpb_[a-z0-9]+)/);

    // Determine effective Job ID
    const jobId = queryJobId || (jobMatch ? jobMatch[1] : null);

    if (jobId) {
        currentJobId = jobId;
        isJobView = true;
        console.log(`Job page detected: ${currentJobId}`);
        // Keep the initial loader on screen while we fetch + render. It's
        // dismissed inside displayResults() (or showJobStatus / showJobError)
        // so the user never sees the page framing with an empty body during
        // the network wait for /api/job/X/status + /api/job/X/results.
        loadJobPage(currentJobId);
        // Safety net: force-dismiss after 30s no matter what, so an
        // unhandled failure can't leave the splash stuck over the page.
        setTimeout(hideInitialLoader, 30000);
    } else {
        isJobView = false;
        showSearchInterface();
        hideInitialLoader();
    }
}

function hideInitialLoader() {
    const loader = document.getElementById('initialLoader');
    if (!loader || loader.dataset.dismissed === '1') return;
    loader.dataset.dismissed = '1';
    loader.style.transition = 'opacity 0.3s ease';
    loader.style.opacity = '0';
    setTimeout(() => loader.remove(), 300);
}

function showSearchInterface() {
    // Show normal search interface
    const header = document.getElementById('mainHeader');
    if (header) header.style.display = 'block';
    
    const inputContainer = document.querySelector('.input-container');
    if (inputContainer) {
        inputContainer.style.display = 'grid';
    }
}

async function submitJob() {
    // Get genome and protein from the correct selectors (single selectors in new layout)
    const genome = document.getElementById('genomeSelect').value;
    const protein = document.getElementById('proteinSelect').value;

    // Determine mode and collect parameters
    let params = {
        genome: genome,
        protein: protein
    };

    if (currentInputMode === 'gene') {
        const geneSymbol = document.getElementById('geneInput').value.trim();
        if (!geneSymbol) {
            showError('Please enter a gene symbol');
            return;
        }
        params.mode = 'gene';
        params.geneSymbol = geneSymbol;

    } else if (currentInputMode === 'sequence') {
        const rawSeq = document.getElementById('seqInput').value;
        if (!rawSeq.trim()) {
            showError('Please paste a DNA sequence');
            return;
        }
        const parsed = parseFastaOrPlain(rawSeq);
        if (parsed.sequence.length > MAX_SEQUENCE_LENGTH) {
            showError(`Sequence too long: ${parsed.sequence.length.toLocaleString()} bp (max 500,000 bp)`);
            return;
        }
        params.mode = 'sequence';
        params.sequence = parsed.sequence;
        params.sequenceName = parsed.name || 'Custom Sequence';

    } else if (currentInputMode === 'ncbi') {
        // NCBI mode - use the fetched sequence (includes FASTA header)
        const ncbiTextarea = document.getElementById('ncbiSeqInput');
        const rawContent = ncbiTextarea.value.trim();
        if (!rawContent) {
            showError('Please fetch a sequence from NCBI first');
            return;
        }

        // Parse FASTA content (header + sequence)
        const parsed = parseFastaOrPlain(rawContent);
        if (parsed.sequence.length > MAX_SEQUENCE_LENGTH) {
            showError(`Sequence too long: ${parsed.sequence.length.toLocaleString()} bp (max 500,000 bp)`);
            return;
        }

        // Use the stored NCBI description or parsed name
        const ncbiDescription = ncbiTextarea.dataset.ncbiDescription || parsed.name;
        const accession = document.getElementById('ncbiAccession').value.trim();

        params.mode = 'sequence';  // Treat as sequence mode for backend
        params.sequence = parsed.sequence;
        params.sequenceName = ncbiDescription || accession || 'NCBI Sequence';
    }

    try {
        // Submit job to backend
        const response = await fetch(API_BASE_URL + '/api/submit_job', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(params)
        });

        if (!response.ok) throw new Error('Job submission failed');

        const data = await response.json();
        console.log('Job submitted:', data);

        // Redirect to job page
        window.location.href = data.url;

    } catch (error) {
        console.error('Error submitting job:', error);
        showError('Failed to submit job. Is the backend server running?');
    }
}

async function loadJobPage(jobId) {
    console.log(`Loading job page for: ${jobId}`);

    // Hide search interface
    const inputContainer = document.querySelector('.input-container');
    if (inputContainer) {
        inputContainer.style.display = 'none';
    }

    // Check job status first
    try {
        const statusResponse = await fetch(`${API_BASE_URL}/api/job/${jobId}/status`);
        if (!statusResponse.ok) throw new Error('Job not found');

        const statusData = await statusResponse.json();

        // IF PENDING/CREATED: Execute logic (Client-Side Worker)
        if (statusData.status === 'pending' || statusData.status === 'created') {
            showJobStatus(jobId);
            console.log('Job pending - starting execution...');
            await executeJobLocally(jobId, statusData.parameters);
        } else if (statusData.status === 'completed') {
            // Already done - load results directly without showing dashboard
            const resultsResponse = await fetch(`${API_BASE_URL}/api/job/${jobId}/results`);
            if (resultsResponse.ok) {
                const results = await resultsResponse.json();
                displayJobResults(results);
            }
        } else {
            // Processing or failed - show status and poll
            showJobStatus(jobId);
            pollJobStatus(jobId);
        }

    } catch (error) {
        console.error('Error loading job:', error);
        showJobError(jobId, error.message);
    }
}

async function executeJobLocally(jobId, params) {
    try {
        let results = null;

        // Setup global variables
        currentGenome = params.genome;
        currentProtein = params.protein;
        currentMode = params.mode;

        // Update status to show we are starting
        const statusMsg = document.getElementById('jobStatusMessage');
        if (statusMsg) statusMsg.textContent = 'Identifying guides...';

        if (params.mode === 'gene') {
            console.log(`Executing gene search for ${params.geneSymbol}...`);
            results = await executeGeneSearch(params.geneSymbol, params.genome, params.protein);
        } else {
            console.log('Executing sequence search...');
            results = await executeSequenceSearch(params.sequence, params.sequenceName, params.genome, params.protein);
        }

        // Trigger Background Analysis (Async)
        console.log('Starting background analysis...');

        const payload = {
            ...results,
            genome: params.genome,
            protein: params.protein,
            proteinConfig: PROTEIN_CONFIG[params.protein]
        };

        await fetch(`${API_BASE_URL}/api/job/${jobId}/analyze`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        // Start polling immediately
        // The backend will update status to 'running' -> 'completed'
        pollJobStatus(jobId);

    } catch (error) {
        console.error('Job execution failed:', error);
        showJobError(jobId, `Execution failed: ${error.message}`);
    }
}


function showJobStatus(jobId) {
    const dashboard = document.getElementById('jobDashboard');
    const inputContainer = document.querySelector('.input-container');
    const resultsContainer = document.getElementById('results');
    const heroHeader = document.querySelector('.hero-header');

    if (inputContainer) inputContainer.style.display = 'none';
    if (resultsContainer) resultsContainer.style.display = 'none';
    if (heroHeader) heroHeader.style.display = 'none';

    dashboard.style.display = 'block';
    // Dashboard is now visible — safe to dismiss the splash loader.
    if (typeof hideInitialLoader === 'function') hideInitialLoader();
    dashboard.innerHTML = `
        <div class="job-dashboard" style="max-width: min(1100px, calc(100vw - 2rem)); margin: 4rem auto; font-family: 'Inter', sans-serif;">
            <div class="dashboard-card" style="background: white; border-radius: 20px; padding: 3rem; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px rgba(0,0,0,0.02); text-align: center;">
                <h1 style="font-size: 2rem; font-weight: 800; color: #0f172a; margin-bottom: 0.5rem;">Analysis Dashboard</h1>
                <p style="color: #64748b; margin-bottom: 2.5rem;">Your guide RNA design request is being processed by our high-performance computing cluster.</p>
                
                <div style="display: flex; justify-content: center; gap: 3rem; margin-bottom: 3rem; border-top: 1px solid #f1f5f9; border-bottom: 1px solid #f1f5f9; padding: 1.5rem 0;">
                    <div style="text-align: left;">
                        <span style="font-size: 0.7rem; font-weight: 800; text-transform: uppercase; color: #94a3b8; display: block; margin-bottom: 0.25rem;">Job ID</span>
                        <code style="font-family: 'JetBrains Mono', monospace; font-size: 1.1rem; color: #1e3a5f; font-weight: 700;">${jobId}</code>
                    </div>
                    <div style="text-align: left;">
                        <span style="font-size: 0.7rem; font-weight: 800; text-transform: uppercase; color: #94a3b8; display: block; margin-bottom: 0.25rem;">Status</span>
                        <span id="jobStatusBadge" style="background: #f1f5f9; color: #475569; padding: 0.25rem 0.75rem; border-radius: 6px; font-size: 0.85rem; font-weight: 700; text-transform: uppercase;">Initializing</span>
                    </div>
                </div>

                <div id="queueInfo" style="display: none; margin-bottom: 1.5rem; font-size: 0.85rem; color: #64748b;">
                    Queue position: <span id="queuePos">--</span> &nbsp;·&nbsp; Est. wait: ~<span id="waitTime">--</span> min
                </div>

                <div class="progress-section" style="margin-bottom: 2.5rem;">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 0.75rem;">
                        <span style="font-size: 0.9rem; font-weight: 700; color: #1e293b;" id="progressLabel">Processing...</span>
                        <span style="font-size: 0.9rem; font-weight: 700; color: #1e3a5f;" id="progressPercent">0%</span>
                    </div>
                    <div class="progress-container" style="height: 14px; background: #f1f5f9; border-radius: 10px; overflow: hidden; margin-bottom: 1rem;">
                        <div id="jobProgressBar" style="width: 0%; height: 100%; background: linear-gradient(90deg, #1e3a5f, #3b82f6); transition: width 0.5s ease;"></div>
                    </div>
                    <div id="currentStepMessage" style="font-size: 0.85rem; color: #64748b; font-weight: 500;">Waiting for server...</div>
                </div>

                <div style="display: flex; justify-content: center; gap: 1rem; margin-top: 3rem;">
                    <button onclick="copyJobUrl(event)" style="background: white; border: 1px solid #e2e8f0; padding: 0.75rem 1.5rem; border-radius: 10px; font-weight: 700; color: #475569; cursor: pointer; transition: all 0.2s;">Copy Status Link</button>
                    <button onclick="location.reload()" style="background: #1e3a5f; border: none; padding: 0.75rem 1.5rem; border-radius: 10px; font-weight: 700; color: white; cursor: pointer; transition: all 0.2s;">Refresh Status</button>
                </div>
            </div>
        </div>
    `;
}

async function pollJobStatus(jobId) {
    try {
        const response = await fetch(`${API_BASE_URL}/api/job/${jobId}/status`);
        const status = await response.json();

        // Update UI Elements
        const progressBar = document.getElementById('jobProgressBar');
        const progressPercent = document.getElementById('progressPercent');
        const statusBadge = document.getElementById('jobStatusBadge');
        const currentStepMessage = document.getElementById('currentStepMessage');
        const queueInfo = document.getElementById('queueInfo');

        if (status.progress) {
            if (progressBar) progressBar.style.width = `${status.progress.percent}%`;
            if (progressPercent) progressPercent.textContent = `${status.progress.percent}%`;
            if (currentStepMessage) {
                currentStepMessage.textContent = status.progress.message || 'Processing...';
            }
        }

        if (statusBadge) {
            statusBadge.textContent = status.status;
            if (status.status === 'queued') {
                statusBadge.style.background = '#fef3c7';
                statusBadge.style.color = '#92400e';
            } else if (status.status === 'running') {
                statusBadge.style.background = '#e0f2fe';
                statusBadge.style.color = '#0369a1';
            } else if (status.status === 'completed') {
                statusBadge.style.background = '#dcfce7';
                statusBadge.style.color = '#166534';
            }
        }

        if (status.status === 'queued' || status.status === 'pending') {
            if (queueInfo) {
                queueInfo.style.display = 'block';
                const queuePos = document.getElementById('queuePos');
                const waitTime = document.getElementById('waitTime');
                if (queuePos) queuePos.textContent = status.queuePosition || '1';
                if (waitTime) waitTime.textContent = status.estimatedWaitMinutes || '2-5';
            }
        } else {
            if (queueInfo) queueInfo.style.display = 'none';
        }

        if (status.status === 'completed') {
            console.log('Job completed. Fetching results...');
            const resultsResponse = await fetch(`${API_BASE_URL}/api/job/${jobId}/results`);
            const results = await resultsResponse.json();
            displayJobResults(results);
            return;
        } else if (status.status === 'failed') {
            showJobError(jobId, status.error || 'The analysis encountered an internal error.');
            return;
        }

        setTimeout(() => pollJobStatus(jobId), 2000);
    } catch (error) {
        console.error('Polling error:', error);
        setTimeout(() => pollJobStatus(jobId), 5000);
    }
}

function displayJobResults(results) {
    console.log('Displaying job results:', results);

    // NOTE: dashboard is intentionally NOT hidden here, and #results is NOT
    // shown here. Both swaps happen inside displayResults() at the end of
    // rendering, in the same animation frame, so the user never sees an
    // empty results panel between the progress dashboard and the populated
    // results.

    // Hide hero header for cleaner view
    const mainHeader = document.getElementById('mainHeader');
    if (mainHeader) mainHeader.style.display = 'none';

    // Restore context from job results or parameters
    // The backend might save these at the top level or inside a parameters object
    const protein = results.protein || (results.parameters ? results.parameters.protein : null);
    const genome = results.genome || (results.parameters ? results.parameters.genome : null);

    if (protein) {
        currentProtein = protein;
        console.log(`Restored protein from job: ${currentProtein}`);
        
        // Sync UI dropdowns
        const p1 = document.getElementById('proteinSelect');
        const p2 = document.getElementById('proteinSelectSeq');
        if (p1) p1.value = currentProtein;
        if (p2) p2.value = currentProtein;
        
        if (typeof updateProteinInfo === 'function') updateProteinInfo();
    }

    if (genome) {
        currentGenome = genome;
        console.log(`Restored genome from job: ${currentGenome}`);
        
        // Sync UI dropdowns
        const g1 = document.getElementById('genomeSelect');
        const g2 = document.getElementById('genomeSelectSeq');
        if (g1) g1.value = currentGenome;
        if (g2) g2.value = currentGenome;
    }

    // Restore globals for browser/filters to work
    window.currentGeneInfo = results.geneInfo;
    window.currentExons = results.exons || [];
    window.currentCDS = results.cds || [];
    window.currentSequence = results.sequence || '';

    // Restore browser state if provided
    if (results.browserState) {
        if (results.browserState.transcriptId) browserState.transcriptId = results.browserState.transcriptId;
        if (results.browserState.genomicStart) browserState.genomicStart = results.browserState.genomicStart;
    }

    // Use existing displayResults function to render the data
    if (results.geneInfo && results.guides) {
        try {
            displayResults(
                results.geneInfo,
                results.guides,
                results.exons || [],
                results.cds || [],
                results.sequence || ''
            );
        } catch (e) {
            console.error("Error in displayResults:", e);
            showJobError(currentJobId || 'unknown', "Error rendering results: " + e.message);
        }
    } else {
        console.error("Invalid results data:", results);
        showJobError(currentJobId || 'unknown', "Results data corrupted or missing.");
    }
}

function copyJobUrl(event) {
    const url = window.location.href;
    const btn = event ? event.target : null;
    
    const updateBtn = () => {
        if (btn) {
            const originalText = btn.textContent;
            btn.textContent = '✅ Copied!';
            const originalBg = btn.style.background;
            const originalColor = btn.style.color;
            btn.style.background = '#10b981';
            btn.style.color = 'white';
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = originalBg;
                btn.style.color = originalColor;
            }, 2000);
        }
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(updateBtn).catch(err => {
            console.error('Failed to copy: ', err);
            fallbackCopyTextToClipboard(url, updateBtn);
        });
    } else {
        fallbackCopyTextToClipboard(url, updateBtn);
    }
}

function fallbackCopyTextToClipboard(text, callback) {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    
    // Ensure the textarea is not visible
    textArea.style.position = "fixed";
    textArea.style.left = "-9999px";
    textArea.style.top = "0";
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();

    try {
        const successful = document.execCommand('copy');
        if (successful && callback) callback();
    } catch (err) {
        console.error('Fallback copy failed', err);
    }

    document.body.removeChild(textArea);
}

function showJobError(jobId, errorMsg) {
    // Dismiss splash loader so the error is actually visible if this
    // path runs during the initial job-page load.
    if (typeof hideInitialLoader === 'function') hideInitialLoader();

    // Remove existing status card to avoid overlap
    const statusCard = document.getElementById('jobStatusCard');
    if (statusCard) statusCard.remove();

    const container = document.querySelector('.container');
    const header = container.querySelector('header');

    // Remove existing error cards
    const existingErrors = document.querySelectorAll('.job-error-card');
    existingErrors.forEach(e => e.remove());

    const errorCard = document.createElement('div');
    errorCard.className = 'job-status-card job-error-card';
    errorCard.style.borderLeft = '4px solid #dc2626';

    errorCard.innerHTML = `
        <div class="job-card">
            <h2 style="color: #dc2626">❌ Job Error</h2>
            <p class="job-id-display">Job ID: <code>${jobId}</code></p>
            
            <p class="error-message" style="background: #fef2f2; padding: 1rem; border-radius: 6px; margin: 1rem 0;">
                ${errorMsg}
            </p>
            
            <div class="job-actions">
                <button onclick="showSearchInterface()" class="new-search-btn">Start New Search</button>
            </div>
        </div>
    `;

    // Try to insert after header
    if (header && header.parentNode) {
        header.parentNode.insertBefore(errorCard, header.nextSibling);
    } else {
        container.prepend(errorCard);
    }
}

// ============================================================ 
// PASTE SEQUENCE MODE
// ============================================================ 

let currentMode = 'gene'; // 'gene' or 'sequence'

function switchToGeneMode() {
    currentMode = 'gene';
    document.getElementById('geneSearchMode').style.display = 'block';
    document.getElementById('pasteSeqMode').style.display = 'none';
    document.getElementById('geneModeBtn').classList.add('active');
    document.getElementById('seqModeBtn').classList.remove('active');
}

function switchToSeqMode() {
    currentMode = 'sequence';
    document.getElementById('geneSearchMode').style.display = 'none';
    document.getElementById('pasteSeqMode').style.display = 'block';
    document.getElementById('geneModeBtn').classList.remove('active');
    document.getElementById('seqModeBtn').classList.add('active');
}

function parseFastaOrPlain(input) {
    const lines = input.trim().split(/\r?\n/);
    if (lines[0].startsWith('>')) {
        const name = lines[0].substring(1).trim() || 'Custom Sequence';
        const sequence = lines.slice(1).join('').replace(/\s+/g, '').toUpperCase();
        return { name, sequence, isFasta: true };
    } else {
        const sequence = input.replace(/\s+/g, '').toUpperCase();
        return { name: 'Custom Sequence', sequence, isFasta: false };
    }
}

function validateSequence(seq) {
    if (!/^[ATCGN]+$/.test(seq)) {
        const invalidChars = seq.match(/[^ATCGN]/g);
        return { valid: false, error: `Invalid characters: ${invalidChars ? invalidChars.slice(0, 5).join(', ') : 'unknown'}` };
    }
    if (seq.length < 50) {
        return { valid: false, error: 'Sequence too short (min 50 bp)' };
    }
    return { valid: true, sequence: seq };
}

function calculateGC(seq) {
    if (!seq) return 0;
    const gcCount = (seq.match(/[GC]/gi) || []).length;
    return ((gcCount / seq.length) * 100).toFixed(1);
}

function updateSeqStats() {
    const rawInput = document.getElementById('seqInput').value;
    if (!rawInput.trim()) {
        document.getElementById('seqStats').textContent = 'Length: 0 bp | GC: 0% | Format: None';
        return;
    }
    const parsed = parseFastaOrPlain(rawInput);
    const length = parsed.sequence.length;
    const gc = calculateGC(parsed.sequence);
    const format = parsed.isFasta ? 'FASTA' : 'Plain';
    document.getElementById('seqStats').textContent = `Length: ${length.toLocaleString()} bp | GC: ${gc}% | Format: ${format}`;
}

/**
 * Process custom pasted sequence
 */
async function processCustomSequence() {
    // Get protein selection from sequence mode
    const proteinSelect = document.getElementById('proteinSelectSeq');
    currentProtein = proteinSelect ? proteinSelect.value : 'cas9';

    // Get genome selection from sequence mode
    const genomeSelect = document.getElementById('genomeSelectSeq');
    currentGenome = genomeSelect ? genomeSelect.value : 'hg38';

    const rawInput = document.getElementById('seqInput').value;
    const errorMsgElement = document.getElementById('errorMsgSeq');

    if (!rawInput.trim()) {
        errorMsgElement.textContent = 'Please paste a DNA sequence';
        errorMsgElement.style.display = 'block';
        return;
    }

    try {
        // Hide error
        errorMsgElement.style.display = 'none';

        // Show loading
        const btnText = document.getElementById('btnTextSeq');
        const btnLoader = document.getElementById('btnLoaderSeq');
        btnText.style.display = 'none';
        btnLoader.style.display = 'inline-block';

        // Parse FASTA or plain sequence
        const parsed = parseFastaOrPlain(rawInput);

        // Validate sequence
        const validation = validateSequence(parsed.sequence);
        if (!validation.valid) {
            throw new Error(validation.error);
        }

        const sequence = validation.sequence;
        const seqName = parsed.name;

        console.log(`Processing custom sequence: "${seqName}" (${sequence.length} bp, Format: ${parsed.isFasta ? 'FASTA' : 'Plain'})`);

        // Create mock gene info (matches structure from gene search)
        const geneInfo = {
            symbol: seqName,
            id: 'custom_sequence',
            displayLabel: seqName,
            assembly_name: currentGenome,
            start: 0,  // Start from 0 for aligned coordinates
            end: sequence.length - 1,
            genomicStart: 1,  // For display
            genomicEnd: sequence.length,
            strand: 1,
            seq_region_name: 'custom',
            chromosome: 'custom',
            description: `Custom pasted sequence (${parsed.isFasta ? 'FASTA' : 'Plain'} format)`
        };

        // No CDS/exons for custom sequences
        const relativeCDS = [];
        const exons = [];
        const sequenceStart = 1;

        // Store data (same as gene search)
        window.currentGeneInfo = geneInfo;
        window.currentExons = exons;
        window.currentCDS = relativeCDS;
        window.currentSequence = sequence;

        browserState.transcriptId = null;
        browserState.genomicStart = sequenceStart;

        // Find guides (EXACT same call as line 390 in gene search)
        const guides = findAllGuides(sequence, relativeCDS, exons, sequenceStart, currentProtein, '+');

        // Batch off-target analysis (same as gene search)
        if (guides.length > 0) {
            btnText.textContent = `Found ${guides.length} guides. Analyzing off-targets...`;
            btnText.style.display = 'inline';

            // Assign IDs to guides
            guides.forEach((g, i) => g.id = `guide_${i}`);

            try {
                await analyzeGuidesBatch(guides);
            } catch (e) {
                console.error("Batch analysis failed:", e);
            }
        }

        // Display results (same as gene search)
        displayResults(geneInfo, guides, exons, relativeCDS, sequence);

        // Hide loading
        btnText.textContent = 'Design Guides';
        btnText.style.display = 'inline';
        btnLoader.style.display = 'none';

    } catch (error) {
        console.error('Error processing custom sequence:', error);
        errorMsgElement.textContent = error.message;
        errorMsgElement.style.display = 'block';

        // Hide loading
        const btnText = document.getElementById('btnTextSeq');
        const btnLoader = document.getElementById('btnLoaderSeq');
        btnText.textContent = 'Design Guides';
        btnText.style.display = 'inline';
        btnLoader.style.display = 'none';
    }
}

// ============================================================ 
// SEARCH/DESIGN LOGIC
// ============================================================ 


// Search gene
async function searchGene() {
    // **NEW: Job-based system - submit job instead of direct processing**
    await submitJob();
}

// OLD searchGene function (kept for reference, not used)
async function searchGeneOLD() {
    // Check current mode and delegate
    if (currentMode === 'sequence') {
        await processCustomSequence();
        return;
    }

    // Gene search mode (existing code)
    const proteinSelect = document.getElementById('proteinSelect');
    currentProtein = proteinSelect ? proteinSelect.value : 'cas9';

    // Get selected genome
    const genomeSelect = document.getElementById('genomeSelect');
    currentGenome = genomeSelect ? genomeSelect.value : 'hg38';

    const symbol = document.getElementById('geneInput').value.trim();
    if (!symbol) {
        showError('Please enter a gene symbol');
        return;
    }

    console.log(`Searching for ${symbol} in ${GENOME_CONFIG[currentGenome].name} (${GENOME_CONFIG[currentGenome].ensembl})`);

    try {
        hideError();
        hideResults();

        // FIX: Clear and reset input field to prevent concatenation
        document.getElementById('geneInput').value = symbol;

        setLoading(true);

        const geneInfo = await getGeneInfo(symbol);

        // Get CDS with transcript ID FIRST
        const cdsData = await getCDS(geneInfo.id);
        const transcriptId = cdsData.transcriptId;

        let sequence, sequenceStart, sequenceEnd;

        // CRITICAL: Use canonical TRANSCRIPT boundaries, not gene boundaries
        // This ensures the sequence matches the exon structure exactly
        if (cdsData.canonical) {
            sequenceStart = cdsData.canonical.start;
            sequenceEnd = cdsData.canonical.end;
            console.log(`Using canonical transcript boundaries: ${sequenceStart}-${sequenceEnd} (${((sequenceEnd - sequenceStart + 1) / 1000).toFixed(1)} kb)`);
        } else if (transcriptId) {
            // Fallback: get transcript boundaries
            const transcriptInfo = await getTranscriptInfo(transcriptId);
            sequenceStart = transcriptInfo.start;
            sequenceEnd = transcriptInfo.end;
        } else {
            // Last resort: use gene boundaries
            sequenceStart = geneInfo.start;
            sequenceEnd = geneInfo.end;
        }

        // Fetch genomic sequence for the transcript region
        const chr = geneInfo.chromosome;
        const species = GENOME_CONFIG[currentGenome].ensembl;
        const regionURL = `${ENSEMBL_API}/sequence/region/${species}/${chr}:${sequenceStart}..${sequenceEnd}:1?content-type=application/json`;

        console.log(`Fetching GENOMIC sequence from ${sequenceStart} to ${sequenceEnd} (${((sequenceEnd - sequenceStart + 1) / 1000).toFixed(1)} kb)`);
        console.log(`Gene strand: ${geneInfo.strand === 1 ? '+' : '-'}`);

        const seqResponse = await fetch(regionURL);
        if (!seqResponse.ok) throw new Error('Failed to fetch sequence');
        const seqData = await seqResponse.json();
        sequence = seqData.seq;

        // Get exons from canonical transcript object (already fetched by getCDS)
        let exons;
        if (cdsData.canonical && cdsData.canonical.Exon) {
            // Use exons from canonical transcript
            exons = cdsData.canonical.Exon.map(e => ({
                id: e.id,
                start: e.start - sequenceStart,
                end: e.end - sequenceStart
            }));
            console.log(`Using ${exons.length} exons from canonical transcript ${cdsData.transcriptId}`);
        } else if (cdsData.transcriptId) {
            // Fallback: fetch from overlap API
            const transcriptResponse = await fetch(`${apiBase}/overlap/id/${cdsData.transcriptId}?feature=exon;content-type=application/json`);
            if (transcriptResponse.ok) {
                const exonData = await transcriptResponse.json();
                exons = exonData
                    .filter(e => e.Parent === cdsData.transcriptId || e.transcript_id === cdsData.transcriptId)
                    .map(e => ({ id: e.id, start: e.start - sequenceStart, end: e.end - sequenceStart }));
                console.log(`Fetched ${exons.length} exons for transcript ${cdsData.transcriptId}`);
            } else {
                exons = await getExons(geneInfo.id);
                exons = exons.map(e => ({ ...e, start: e.start - sequenceStart, end: e.end - sequenceStart }));
            }
        } else {
            exons = await getExons(geneInfo.id);
            exons = exons.map(e => ({ ...e, start: e.start - sequenceStart, end: e.end - sequenceStart }));
        }

        // Convert CDS to relative coordinates
        const relativeCDS = cdsData.cds.map(c => ({ ...c, start: c.start - sequenceStart, end: c.end - sequenceStart }));

        const geneStrandSymbol = geneInfo.strand === 1 ? '+' : '-';
        const guides = findAllGuides(sequence, relativeCDS.length > 0 ? relativeCDS : [], exons, sequenceStart, currentProtein, geneStrandSymbol);

        browserState.transcriptId = cdsData.transcriptId;
        browserState.genomicStart = sequenceStart;

        const alignedGeneInfo = { ...geneInfo, start: 0, end: sequence.length - 1, genomicStart: sequenceStart, genomicEnd: sequenceEnd };

        // Store data for later display
        window.currentGeneInfo = alignedGeneInfo;
        window.currentExons = exons;
        window.currentCDS = relativeCDS;
        window.currentSequence = sequence;

        // BATCH OFF-TARGET ANALYSIS
        if (guides.length > 0) {
            setLoading(true, `Found ${guides.length} guides. Analyzing off-targets (this may take a moment)...`);

            // Assign IDs to guides for backend
            guides.forEach((g, i) => g.id = `guide_${i}`);

            try {
                await analyzeGuidesBatch(guides);
            } catch (e) {
                console.error("Batch analysis failed:", e);
            }
        }

        displayResults(alignedGeneInfo, guides, exons, relativeCDS, sequence);
    } catch (err) {
        showError(err.message);
        setLoading(false);  // Only reset on error
    }
}

async function searchByCoordinates(input) {
    const coords = parseGenomicCoordinates(input);
    if (!coords) {
        throw new Error('Invalid coordinate format. Use: chr17:7668421-7687490');
    }

    const sequence = await fetchSequenceByCoordinates(coords.chromosome, coords.start, coords.end);
    const overlappingGenes = await findOverlappingGenes(coords.chromosome, coords.start, coords.end);

    const geneInfo = {
        symbol: overlappingGenes.length > 0
            ? overlappingGenes.map(g => g.external_name).join(', ')
            : 'Intergenic Region',
        description: overlappingGenes.length > 0
            ? `Genomic region on chr${coords.chromosome} (${overlappingGenes.map(g => g.external_name).join(', ')})`
            : `Genomic region on chromosome ${coords.chromosome}`,
        chromosome: coords.chromosome,
        start: 0,
        end: sequence.length - 1,
        genomicStart: coords.start,
        genomicEnd: coords.end,
        strand: 1,
        id: `chr${coords.chromosome}:${coords.start}-${coords.end}`,
        isCoordinateSearch: true
    };

    let exons = [];
    let cds = [];

    if (overlappingGenes.length > 0) {
        try {
            const firstGene = overlappingGenes[0];
            const exonData = await getExons(firstGene.id);
            exons = exonData
                .filter(e => e.end >= coords.start && e.start <= coords.end)
                .map(e => ({
                    id: e.id,
                    start: Math.max(e.start - coords.start, 0),
                    end: Math.min(e.end - coords.start, sequence.length - 1)
                }));

            const cdsData = await getCDS(firstGene.id);
            if (cdsData.cds && cdsData.cds.length > 0) {
                cds = cdsData.cds
                    .filter(c => c.end >= coords.start && c.start <= coords.end)
                    .map(c => ({
                        start: Math.max(c.start - coords.start, 0),
                        end: Math.min(c.end - coords.start, sequence.length - 1),
                        transcript_id: cdsData.transcriptId
                    }));
                browserState.transcriptId = cdsData.transcriptId;
            }
        } catch (error) {
            console.warn('Could not fetch gene details:', error);
        }
    }

    const guides = findAllGuides(sequence, cds, exons, coords.start, currentProtein, '+');
    browserState.genomicStart = coords.start;

    window.currentGeneInfo = geneInfo;
    window.currentExons = exons;
    window.currentCDS = cds;
    window.currentSequence = sequence;

    // BATCH OFF-TARGET ANALYSIS
    if (guides.length > 0) {
        // Show loading state manually since searchByCoordinates doesn't call setLoading initially in this flow
        const loader = document.getElementById('loader');
        if (loader) {
            loader.style.display = 'flex';
            const loadingText = document.getElementById('loadingText');
            if (loadingText) loadingText.textContent = `Found ${guides.length} guides. Analyzing off-targets...`;
        }

        // Assign IDs to guides for backend
        guides.forEach((g, i) => g.id = `guide_${i}`);

        try {
            await analyzeGuidesBatch(guides);
        } catch (e) {
            console.error("Batch analysis failed:", e);
            alert(`Batch off-target analysis error: ${e.message}. Check console for details.`);
        }
    }

    displayResults(geneInfo, guides, exons, cds, sequence);
}

async function getGeneInfo(symbol) {
    const genomeConfig = GENOME_CONFIG[currentGenome];
    const species = genomeConfig.ensembl;
    const apiBase = genomeConfig.api || ENSEMBL_API;
    const response = await fetch(`${apiBase}/lookup/symbol/${species}/${symbol}?content-type=application/json`);
    if (!response.ok) throw new Error(`Gene "${symbol}" not found in ${GENOME_CONFIG[currentGenome].name}`);
    const data = await response.json();
    return {
        id: data.id,
        symbol: data.display_name,
        description: data.description,
        chromosome: data.seq_region_name,
        start: data.start,
        end: data.end,
        strand: data.strand
    };
}

async function getTranscriptInfo(transcriptId) {
    const apiBase = GENOME_CONFIG[currentGenome].api || ENSEMBL_API;
    const response = await fetch(`${apiBase}/lookup/id/${transcriptId}?content-type=application/json`);
    if (!response.ok) throw new Error('Failed to fetch transcript info');
    const data = await response.json();
    return {
        start: data.start,
        end: data.end,
        strand: data.strand
    };
}

async function getSequence(geneId) {
    const apiBase = GENOME_CONFIG[currentGenome].api || ENSEMBL_API;
    const response = await fetch(`${apiBase}/sequence/id/${geneId}?content-type=application/json`);
    if (!response.ok) throw new Error('Failed to fetch sequence');
    return (await response.json()).seq;
}

async function getExons(geneId) {
    const apiBase = GENOME_CONFIG[currentGenome].api || ENSEMBL_API;
    const response = await fetch(`${apiBase}/overlap/id/${geneId}?feature=exon;content-type=application/json`);
    if (!response.ok) throw new Error('Failed to fetch exons');
    return (await response.json()).map(e => ({
        id: e.exon_id,
        start: e.start,
        end: e.end,
        type: 'exon',
        Parent: e.Parent || e.transcript_id // Store parent transcript ID
    }));
}

// Get coding sequence (CDS) regions - these are what we should target for guides

async function getCanonicalTranscript(geneId) {
    try {
        const apiBase = GENOME_CONFIG[currentGenome].api || ENSEMBL_API;
        const response = await fetch(`${apiBase}/lookup/id/${geneId}?expand=1;content-type=application/json`);
        if (!response.ok) return null;
        const data = await response.json();
        if (!data.Transcript || data.Transcript.length === 0) return null;

        // Find canonical
        const canonical = data.Transcript.find(t => t.is_canonical);
        if (canonical) {
            console.log(`Found canonical transcript: ${canonical.id} (${canonical.display_name || 'no name'})`);
            return canonical;
        }

        // Fallback: longest transcript (by length)
        return data.Transcript.sort((a, b) => (b.end - b.start) - (a.end - a.start))[0];
    } catch (e) {
        console.warn('Error fetching canonical transcript:', e);
        return null;
    }
}

async function getCDS(geneId) {
    // 1. Try to get canonical transcript first
    const canonical = await getCanonicalTranscript(geneId);
    const targetTid = canonical ? canonical.id : null;

    const apiBase = GENOME_CONFIG[currentGenome].api || ENSEMBL_API;
    const response = await fetch(`${apiBase}/overlap/id/${geneId}?feature=cds;content-type=application/json`);
    if (!response.ok) {
        console.warn('No CDS found, using all exons');
        return { cds: [], transcriptId: targetTid, canonical: canonical };
    }
    const cdsData = await response.json();

    if (targetTid) {
        // Filter CDS for the canonical transcript
        const filtered = cdsData.filter(c => c.Parent === targetTid || c.transcript_id === targetTid);
        if (filtered.length > 0) {
            return {
                cds: filtered.map(c => ({ id: c.id, start: c.start, end: c.end, type: 'cds' })),
                transcriptId: targetTid,
                canonical: canonical
            };
        }
        console.warn(`Canonical transcript ${targetTid} has no CDS in overlap data, falling back to heuristic.`);
    }

    // Fallback: Group by transcript and pick the one with most CDS regions
    const byTranscript = {};
    cdsData.forEach(c => {
        const tid = c.Parent || c.transcript_id;
        if (!byTranscript[tid]) byTranscript[tid] = [];
        byTranscript[tid].push({
            id: c.id,
            start: c.start,
            end: c.end,
            type: 'cds'
        });
    });

    let bestTranscript = null;
    let maxCDS = 0;
    for (const [tid, regions] of Object.entries(byTranscript)) {
        if (regions.length > maxCDS) {
            maxCDS = regions.length;
            bestTranscript = tid;
        }
    }

    return {
        cds: byTranscript[bestTranscript] || [],
        transcriptId: bestTranscript,
        canonical: canonical
    };
}

/**
 * Assess the quality of a guide RNA
 * @param {Object} guide - Guide object with spacer, pam, gcContent
 * @returns {Object} Quality assessment with score and issues
 */
function assessGuideQuality(guide) {
    const issues = [];
    const warnings = [];
    let score = 100;

    // Check for poly-T stretches (4+ consecutive Ts = early termination risk)
    const polyTRegex = /T{4,}/g;
    const polyTMatches = guide.spacer.match(polyTRegex);
    if (polyTMatches) {
        issues.push(`Poly-T stretch (${polyTMatches[0].length}T)`);
        score -= 30;
    }

    // GC Content scoring
    const gc = parseFloat(guide.gcContent);
    if (gc < 30 || gc > 70) {
        issues.push(`Extreme GC% (${gc}%)`);
        score -= 25;
    } else if (gc < OPTIMAL_GC_MIN || gc > OPTIMAL_GC_MAX) {
        warnings.push(`Suboptimal GC% (${gc}%)`);
        score -= 10;
    }

    // Check for homopolymer runs (3+ same nucleotide)
    const homopolymerRegex = /([ACGT])\1{3,}/g;
    const homopolymers = guide.spacer.match(homopolymerRegex);
    if (homopolymers && homopolymers.length > 0) {
        warnings.push('Homopolymer run detected');
        score -= 5;
    }

    // Ensure score doesn't go below 0
    score = Math.max(0, score);

    // Determine overall rating
    let rating;
    if (score >= 80) rating = 'Excellent';
    else if (score >= 60) rating = 'Good';
    else if (score >= 40) rating = 'Fair';
    else rating = 'Poor';

    return {
        score,
        rating,
        issues,
        warnings,
        hasIssues: issues.length > 0 || warnings.length > 0
    };
}

/**
 * Reverse complement a DNA sequence
 * @param {string} seq - DNA sequence
 * @returns {string} Reverse complement
 */
function reverseComplement(seq) {
    return seq.split('').reverse().map(b => {
        return {
            'A': 'T', 'T': 'A', 'C': 'G', 'G': 'C', 'N': 'N',
            'R': 'Y', 'Y': 'R', 'S': 'S', 'W': 'W', 'K': 'M', 'M': 'K'
        }[b.toUpperCase()] || 'N';
    }).join('');
}



/**
 * Find ALL CRISPR guide RNAs in the entire sequence and classify their genomic region
 * @param {string} sequence - Gene sequence
 * @param {Array} cds - CDS regions to check for overlap
 * @param {Array} exons - Exon regions to check for overlap
 * @param {number} geneStart - Genomic start position
 * @param {string} protein - Protein type (cas9, tnpb_*, etc.)
 * @returns {Array} Array of guide objects with quality scores and region classification
 */
function findAllGuides(sequence, cds, exons, geneStart, protein = 'cas9', geneStrand = '+') {
    const guides = [];
    const seq = sequence.toUpperCase();
    const config = PROTEIN_CONFIG[protein];
    const { spacerLen, pamLen, pamOrientation } = config;

    /**
     * Helper function to determine region type based on guide position
     * Checks if the 20bp guide (spacer only) overlaps CDS, Exon, or Intron
     */
    function classifyGuideRegion(guideStart, guideEnd, cdsRegions, exonRegions) {
        // Outside any exon → Intron
        const overlapsExon = exonRegions.some(e =>
            !(guideEnd < e.start || guideStart > e.end)
        );
        if (!overlapsExon) {
            return { regionType: 'Intron', exonId: 'N/A' };
        }

        // Inside an exon — split into CDS ("Exon") vs UTR using the CDS list.
        // If CDS annotation is absent (e.g. non-coding gene or custom sequence),
        // fall back to the historical 'Exon' bucket so old saved jobs keep
        // showing their guides in the Exons filter.
        const hasCDS = Array.isArray(cdsRegions) && cdsRegions.length > 0;
        const overlapsCDS = hasCDS && cdsRegions.some(c =>
            !(guideEnd < c.start || guideStart > c.end)
        );

        const exonRegion = exonRegions.find(e => !(guideEnd < e.start || guideStart > e.end));
        const exonId = exonRegion ? exonRegion.id : 'N/A';

        if (!hasCDS || overlapsCDS) {
            return { regionType: 'Exon', exonId };
        }
        return { regionType: 'UTR', exonId };
    }

    // Forward Strand
    for (let i = 0; i <= seq.length - (spacerLen + pamLen); i++) {
        let spacer, pam;
        let isMatch = false;

        if (pamOrientation === '3prime') {
            // Cas9: [Spacer][PAM]
            spacer = seq.substring(i, i + spacerLen);
            pam = seq.substring(i + spacerLen, i + spacerLen + pamLen);
            if (pam.endsWith('GG')) isMatch = true;
        } else {
            // TnpB: [PAM][Spacer]
            pam = seq.substring(i, i + pamLen);
            spacer = seq.substring(i + pamLen, i + pamLen + spacerLen);
            if (pam === config.pamSequence) isMatch = true;
        }

        if (isMatch) {
            const pos = geneStart + i;

            // Classify based on 20bp guide (spacer) position only
            const guideStart = pamOrientation === '3prime' ? i : i + pamLen;
            const guideEnd = guideStart + spacerLen - 1;
            const { regionType, exonId } = classifyGuideRegion(guideStart, guideEnd, cds, exons);

            // Orientation relative to gene: sense if guide strand matches gene strand
            const orientation = geneStrand === '+' ? 'sense' : 'antisense';

            const guide = {
                spacer: spacer,
                pam: pam,
                position: i,
                genomicPosition: pos,
                strand: '+', // Genomic strand
                orientation: orientation,
                regionType: regionType,
                exonId: exonId,
                gcContent: ((spacer.match(/[GC]/g) || []).length / spacer.length * 100).toFixed(1)
            };
            guide.quality = assessGuideQuality(guide);
            guides.push(guide);
        }
    }

    // Reverse Strand
    const revSeq = sequence.split('').reverse().map(b => {
        return { 'A': 'T', 'T': 'A', 'C': 'G', 'G': 'C', 'N': 'N' }[b.toUpperCase()] || 'N';
    }).join('');

    for (let i = 0; i <= revSeq.length - (spacerLen + pamLen); i++) {
        let spacer, pam;
        let isMatch = false;

        if (pamOrientation === '3prime') {
            // Cas9: [Spacer][PAM] on reverse
            spacer = revSeq.substring(i, i + spacerLen);
            pam = revSeq.substring(i + spacerLen, i + spacerLen + pamLen);
            if (pam.endsWith('GG')) isMatch = true;
        } else {
            // TnpB: [PAM][Spacer] on reverse
            pam = revSeq.substring(i, i + pamLen);
            spacer = revSeq.substring(i + pamLen, i + pamLen + spacerLen);
            if (pam === config.pamSequence) isMatch = true;
        }

        if (isMatch) {
            const totalLen = spacerLen + pamLen;
            const genomicPos = geneStart + (seq.length - i - totalLen);
            const relativePos = seq.length - i - totalLen;

            // FIX: Correct spacer-based classification for reverse strand
            // For Cas9 (3' PAM) on reverse: Genomic order is [PAM][SPACER], so spacer starts at relativePos + pamLen
            // For TnpB (5' PAM) on reverse: Genomic order is [SPACER][PAM], so spacer starts at relativePos
            const guideStart = pamOrientation === '3prime' ? relativePos + pamLen : relativePos;
            const guideEnd = guideStart + spacerLen - 1;
            const { regionType, exonId } = classifyGuideRegion(guideStart, guideEnd, cds, exons);

            // Orientation relative to gene: sense if guide strand matches gene strand
            const orientation = geneStrand === '-' ? 'sense' : 'antisense';

            const guide = {
                spacer: spacer,
                pam: pam,
                position: relativePos,
                genomicPosition: genomicPos,
                strand: '-', // Genomic strand
                orientation: orientation,
                regionType: regionType,
                exonId: exonId,
                gcContent: ((spacer.match(/[GC]/g) || []).length / spacer.length * 100).toFixed(1)
            };
            guide.quality = assessGuideQuality(guide);
            guides.push(guide);
        }
    }

    return guides;
}

function displayResults(geneInfo, guides, exons, cds, sequence) {
    console.log('Rendering results:', { gene: geneInfo.symbol, guideCount: guides.length });

    // Clear any previous results/content to ensure clean state
    const tbody = document.getElementById('guidesTableBody');
    if (tbody) tbody.innerHTML = '';

    // Render the results section invisibly first.
    // - display: block   → layout is active, so the genome-browser SVG can
    //                      measure getBoundingClientRect().width correctly,
    //                      and the CSS `:has(#results:not([style*="none"]))`
    //                      wider-container rule fires (so we render at the
    //                      final width on the very first pass).
    // - visibility: hidden → user does NOT see the empty cards, blank SVG,
    //                      or empty table while we're populating them.
    // We flip visibility back to "visible" at the end of this function,
    // once everything has been drawn.
    const resultsDiv = document.getElementById('results');
    if (resultsDiv) {
        resultsDiv.style.display = 'block';
        resultsDiv.style.visibility = 'hidden';
    }

    // Reset global state to prevent mixing
    browserState = {
        sequence: '',
        guides: [],
        exons: [],
        geneStart: 0,
        geneEnd: 0,
        viewStart: 0,
        viewEnd: 0,
        zoom: 1,
        svg: null,
        isDragging: false,
        dragStartX: 0,
        dragStartView: 0,
        selectedGuide: null,
        geneInfo: null,
        geneStrand: '+',
        renderPending: false,
        lastRenderTime: 0
    };

    // Hide main landing header/description
    const header = document.getElementById('mainHeader');
    if (header) header.style.display = 'none';

    document.getElementById('geneName').textContent = geneInfo.symbol;
    document.getElementById('geneDescription').textContent = geneInfo.description || 'No description';
    const displayStart = geneInfo.genomicStart || geneInfo.start;
    const displayEnd = geneInfo.genomicEnd || geneInfo.end;
    document.getElementById('chromosome').textContent = `Chr${geneInfo.chromosome}:${displayStart.toLocaleString()}-${displayEnd.toLocaleString()}`;
    document.getElementById('location').textContent = `${(displayEnd - displayStart + 1).toLocaleString()} bp`;

    // Show Gene ID and transcript ID
    const geneIdText = `Gene: ${geneInfo.id}`;
    const transcriptId = cds.length > 0 && cds[0].transcript_id ? ` | Transcript: ${cds[0].transcript_id}` : '';
    document.getElementById('strand').textContent = (geneInfo.strand === 1 ? 'Forward (+)' : 'Reverse (-)') + ' | ' + geneIdText + transcriptId;
    document.getElementById('guideCount').textContent = guides.length;

    // Store guides globally for filtering and pagination
    window.allGuides = guides;
    window.filteredGuides = [...guides];
    window.currentPage = 1;
    window.pageSize = 50;

    // Pass both exons, CDS, and geneInfo to browser
    try {
        displayGenomeBrowser(geneInfo, guides, exons, cds, sequence);
    } catch (e) {
        console.error("Genome browser render failed:", e);
        // Don't stop the rest of the UI from showing
        const browserContainer = document.getElementById('genomeBrowser');
        if (browserContainer) browserContainer.innerHTML = `<div class="error">Genome browser failed to load: ${e.message}</div>`;
    }

    // Reset location filter to default 'All'
    const locFilter = document.getElementById('locationFilter');
    if (locFilter) locFilter.value = 'all';

    // Set Default Sort to Efficiency (Smart Ranking: Exon > Intron, then Eff Score)
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.value = 'efficiency';
    }

    // Apply filters and sort (this populates the guides table rows)
    applyFilters(); // This resets filteredGuides
    sortGuides();   // This applies the efficiency sorting

    // Everything is rendered — reveal the results section and tear down
    // any still-visible loading UI in the same frame so the user sees a
    // single clean swap instead of an empty placeholder mid-render.
    requestAnimationFrame(() => {
        if (resultsDiv) resultsDiv.style.visibility = 'visible';
        const dashboard = document.getElementById('jobDashboard');
        if (dashboard) dashboard.style.display = 'none';
        // If we got here from a deep-link / reload of a finished job, the
        // splash loader is still covering the page. Dismiss it now that
        // the results are populated.
        if (typeof hideInitialLoader === 'function') hideInitialLoader();
        setLoading(false);  // Stop loading spinner
    });
}

// Browser Toggle
function toggleBrowser() {
    const content = document.getElementById('browserContent');
    const icon = document.getElementById('browserToggleIcon');
    content.classList.toggle('collapsed');
    icon.classList.toggle('collapsed');
}

// Filtering — only a Region filter remains (All / Exons / UTRs / Introns).
// Note: old saved jobs were classified only as 'Exon' or 'Intron' (no UTR
// bucket), so when filter === 'Exon' we still match guides with regionType
// 'CDS' to preserve historical results.
function applyFilters() {
    const locationFilter = document.getElementById('locationFilter').value;

    window.filteredGuides = window.allGuides.filter(guide => {
        if (locationFilter === 'all') return true;
        if (locationFilter === 'Exon') {
            return guide.regionType === 'Exon' || guide.regionType === 'CDS';
        }
        return guide.regionType === locationFilter;
    });

    window.currentPage = 1;
    updatePaginationInfo();
    sortGuides(); // Re-apply sorting after filtering
}

function clearFilters() {
    const f = document.getElementById('locationFilter');
    if (f) f.value = 'all';
    applyFilters();
}

// Pagination
function updatePaginationInfo() {
    const total = window.filteredGuides.length;
    const pageSizeValue = document.getElementById('pageSize').value;
    window.pageSize = pageSizeValue === 'all' ? total : parseInt(pageSizeValue);

    const totalPages = Math.ceil(total / window.pageSize);
    const start = (window.currentPage - 1) * window.pageSize + 1;
    const end = Math.min(window.currentPage * window.pageSize, total);

    document.getElementById('displayedCount').textContent = total > 0 ? end - start + 1 : 0;
    document.getElementById('totalCount').textContent = total;
    document.getElementById('pageInfo').textContent = `Page ${window.currentPage} of ${totalPages || 1}`;

    // Update button states
    document.getElementById('firstPageBtn').disabled = window.currentPage === 1;
    document.getElementById('prevPageBtn').disabled = window.currentPage === 1;
    document.getElementById('nextPageBtn').disabled = window.currentPage >= totalPages;
    document.getElementById('lastPageBtn').disabled = window.currentPage >= totalPages;
}

function changePageSize() {
    window.currentPage = 1;
    updatePaginationInfo();
    renderGuides();
}

function goToPage(action) {
    const total = window.filteredGuides.length;
    const totalPages = Math.ceil(total / window.pageSize);

    switch (action) {
        case 'first':
            window.currentPage = 1;
            break;
        case 'prev':
            window.currentPage = Math.max(1, window.currentPage - 1);
            break;
        case 'next':
            window.currentPage = Math.min(totalPages, window.currentPage + 1);
            break;
        case 'last':
            window.currentPage = totalPages;
            break;
    }

    updatePaginationInfo();
    renderGuides();
}

// Render guides based on current pagination
function renderGuides() {
    const start = (window.currentPage - 1) * window.pageSize;
    const end = start + window.pageSize;
    const guidesToDisplay = window.filteredGuides.slice(start, end);

    renderTableView(guidesToDisplay, start);

    updatePaginationInfo();
}

// DYNAMIC HEADER UPDATE
function renderTableView(guides, startIndex) {
    const tbody = document.getElementById('guidesTableBody');
    tbody.innerHTML = '';

    if (guides.length === 0) {
        const row = tbody.insertRow();
        const cell = row.insertCell();
        cell.colSpan = 13;  // Updated: 13 columns (#, Seq, Pos, Strand, GC, CNN, RNN, MM0-MM3, Loc, Info)
        cell.style.textAlign = 'center';
        cell.style.padding = '2rem';
        cell.style.color = '#718096';
        cell.textContent = 'No guides match the current filters';
        return;
    }

    guides.forEach((guide, idx) => {
        // Get TRUE global index from all guides (not just filtered/paginated)
        const globalIdx = window.allGuides.indexOf(guide);
        
        // Display number = Rank in sorted list (not original ID)
        const displayNum = startIndex + idx + 1;

        const row = tbody.insertRow();
        row.setAttribute('data-index', globalIdx);
        row.className = browserState.selectedGuide === globalIdx ? 'selected-row' : '';
        row.onclick = () => handleTableRowClick(globalIdx);

        // Index - show GLOBAL guide number, not filtered index
        const cellIdx = row.insertCell();
        cellIdx.textContent = displayNum;

        // Sequence
        const cellSeq = row.insertCell();
        cellSeq.className = 'sequence-cell';

        const config = PROTEIN_CONFIG[currentProtein];

        if (config.pamOrientation === '3prime') {
            // Cas9 (3' PAM): Biologically 5' is always Spacer-PAM
            cellSeq.innerHTML = `<span class="sequence-spacer">${guide.spacer}</span><span class="sequence-pam">${guide.pam}</span>`;
        } else {
            // TnpB (5' PAM): Biologically 5' is always PAM-Spacer
            // This is the biologically correct order for TnpB
            cellSeq.innerHTML = `<span class="sequence-pam">${guide.pam}</span><span class="sequence-spacer">${guide.spacer}</span>`;
        }

        // Position
        const cellPos = row.insertCell();
        cellPos.className = 'position-cell';
        
        // Add info icon if issues exist (styled as small superscript)
        const issues = (guide.quality?.issues || []).concat(guide.quality?.warnings || []);
        let infoHtml = '';
        if (issues.length > 0) {
            infoHtml = `<sup class="warning-sup" title="${issues.join('\n')}" style="cursor:help; color:#f59e0b; font-size:0.75rem; margin-left:1px; vertical-align:top; font-weight:bold; background:transparent !important; border:none !important;">!</sup>`;
        }
        cellPos.innerHTML = `<span>${guide.genomicPosition.toLocaleString()}</span>${infoHtml}`;

        // Strand (Genomic)
        const cellStrand = row.insertCell();
        const strandClass = guide.strand === '+' ? 'forward' : 'reverse';
        cellStrand.innerHTML = `<span class="strand-badge ${strandClass}">${guide.strand}</span>`;

        // GC%
        const cellGC = row.insertCell();
        const gc = parseFloat(guide.gcContent);
        let gcClass = 'gc-optimal';
        if (gc < 40) gcClass = 'gc-low';
        if (gc > 60) gcClass = 'gc-high';
        cellGC.innerHTML = `<span class="gc-badge ${gcClass}">${guide.gcContent}%</span>`;

        // CNN Efficiency (New Column)
        const cellCNNEff = row.insertCell();
        const cnnEff = guide.cnnEfficiency !== undefined ? parseFloat(guide.cnnEfficiency) : 0;
        let cnnEffClass = 'mm-3'; 
        if (cnnEff >= 60) cnnEffClass = 'mm-0'; 
        else if (cnnEff >= 40) cnnEffClass = 'mm-1'; 
        cellCNNEff.innerHTML = `<span class="mm-badge ${cnnEffClass}" style="width: 50px;">${cnnEff.toFixed(1)}</span>`;

        // RNN Efficiency (New Column)
        const cellRNNEff = row.insertCell();
        const rnnEff = guide.rnnEfficiency !== undefined ? parseFloat(guide.rnnEfficiency) : 0;
        let rnnEffClass = 'mm-3'; 
        if (rnnEff >= 60) rnnEffClass = 'mm-0'; 
        else if (rnnEff >= 40) rnnEffClass = 'mm-1'; 
        cellRNNEff.innerHTML = `<span class="mm-badge ${rnnEffClass}" style="width: 50px;">${rnnEff.toFixed(1)}</span>`;

        // MM0
        const cellMM0 = row.insertCell();
        const mm0 = guide.offTargetCounts ? guide.offTargetCounts[0] || 0 : '-';
        cellMM0.className = 'mm-cell mm-0-bg';
        cellMM0.textContent = mm0;

        // MM1
        const cellMM1 = row.insertCell();
        const mm1 = guide.offTargetCounts ? guide.offTargetCounts[1] || 0 : '-';
        cellMM1.className = 'mm-cell mm-1-bg';
        cellMM1.textContent = mm1;

        // MM2
        const cellMM2 = row.insertCell();
        const mm2 = guide.offTargetCounts ? guide.offTargetCounts[2] || 0 : '-';
        cellMM2.className = 'mm-cell mm-2-bg';
        cellMM2.textContent = mm2;

        // MM3
        const cellMM3 = row.insertCell();
        const mm3 = guide.offTargetCounts ? guide.offTargetCounts[3] || 0 : '-';
        cellMM3.className = 'mm-cell mm-3-bg';
        cellMM3.textContent = mm3;

        // Location
        const cellLocation = row.insertCell();
        const regionType = guide.regionType || 'Unknown';
        const exonId = guide.exonId && guide.exonId !== 'N/A' ? ` (${guide.exonId})` : '';
        let locationClass = 'location-intron';
        if (regionType === 'Exon') locationClass = 'location-exon';
        cellLocation.innerHTML = `<span class="location-badge ${locationClass}">${regionType}${exonId}</span>`;

        // Action Buttons (Design Primers)
        const cellActions = row.insertCell();
        cellActions.className = 'action-cell';
        cellActions.style.textAlign = 'center';
        cellActions.innerHTML = `
            <button class="action-btn action-btn-primers" onclick="viewGuideInfo(${globalIdx}); event.stopPropagation();" title="Design primers and view detailed off-targets">
                Design Primers
            </button>
        `;
    });
}


/**
 * Open guide info in new tab using cached results
 */
function viewGuideInfo(idx) {
    const guide = window.allGuides[idx]; // Use global index (not filtered)
    if (!guide) return;

    // Find the rank in filtered guides (1-based)
    const filteredIdx = window.filteredGuides ? window.filteredGuides.indexOf(guide) : -1;
    const guideRank = filteredIdx !== -1 ? filteredIdx + 1 : idx + 1;

    // Create a form dynamically
    const form = document.createElement('form');
    form.method = 'POST';
    form.action = '/offtargets';
    form.target = '_blank';
    form.style.display = 'none';

    // Add params
    const params = {
        pam: guide.pam,
        guide: guide.spacer,
        mismatches: 3,
        guide_rank: guideRank,  // Guide number in the results table
        // Context for Primers
        genome: window.currentGeneInfo.assembly_name || currentGenome,
        chromosome: window.currentGeneInfo.chromosome,
        position: guide.genomicPosition, // This is the 1-based start
        strand: guide.strand,
        pam_orientation: PROTEIN_CONFIG[currentProtein]?.pamOrientation || '5prime',
        // Display metadata for the page header
        gene_symbol: (window.currentGeneInfo.symbol || window.currentGeneInfo.displayLabel || ''),
        cnn: guide.cnnEfficiency,
        rnn: guide.rnnEfficiency,
        gc: guide.gcContent,
        region_type: guide.regionType || '',
        exon_id: guide.exonId || '',
        cached_results: JSON.stringify(guide.offTargets || []), // Pass cached results!
        primers: JSON.stringify(guide.primers || null)
    };

    for (const [key, value] of Object.entries(params)) {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = key;
        input.value = value;
        form.appendChild(input);
    }

    document.body.appendChild(form);
    form.submit();
    document.body.removeChild(form);
}

function handleTableRowClick(idx) {
    jumpToGuideFromTable(idx);
}

function displayGenomeBrowser(geneInfo, guides, exons, cds, sequence) {
    // Store in browser state
    browserState.sequence = sequence;
    browserState.guides = guides;
    browserState.geneStart = geneInfo.start;
    browserState.geneEnd = geneInfo.end;
    browserState.geneStrand = geneInfo.strand === 1 ? '+' : '-';
    browserState.geneInfo = geneInfo;

    // FIX: Store genomic start and transcript ID for correct coordinate display
    browserState.genomicStart = geneInfo.genomicStart;
    browserState.transcriptId = browserState.transcriptId || geneInfo.transcriptId; // Preserve or set

    // CRITICAL: Sort exons by genomic position for correct numbering (clone first!)
    browserState.exons = [...exons].sort((a, b) => a.start - b.start);
    browserState.cds = cds;




    // Set view to full gene
    // Add 3% padding on each side so gene ends are visible
    const padding = sequence.length * 0.03;
    browserState.viewStart = -padding;
    browserState.viewEnd = sequence.length + padding;

    browserState.svg = document.getElementById('genomeBrowser');

    // Calculate minimum zoom dynamically: at min zoom, should show full padded range
    // minZoom = sequence.length / (sequence.length + 2*padding)
    const totalPaddedLength = sequence.length + 2 * padding;
    const minZoom = sequence.length / totalPaddedLength;

    // Store zoom constraints and padding in browserState
    browserState.minZoom = minZoom;
    browserState.maxZoom = Math.floor(sequence.length / 50); // ~50bp at max zoom
    browserState.padding = padding; // Store padding to avoid recalculation

    // Set initial zoom to minZoom (showing full padded view)
    browserState.zoom = minZoom;

    setupSVGEvents();

    // Render immediately AND after a short delay to ensure SVG is ready
    renderSVG();
    setTimeout(() => renderSVG(), 100);
}

function setupSVGEvents() {
    const svg = browserState.svg;
    const tooltip = document.getElementById('tooltip');

    svg.addEventListener('mousedown', (e) => {
        if (e.target === svg || (e.target.tagName === 'rect' && e.target.classList.contains('bg'))) {
            browserState.isDragging = true;
            browserState.dragStartX = e.clientX;
            browserState.dragStartView = browserState.viewStart;
            svg.style.cursor = 'grabbing';  // Visual feedback
        }
    });

    svg.addEventListener('mousemove', (e) => {
        if (browserState.isDragging) {
            const dx = e.clientX - browserState.dragStartX;
            const rect = svg.getBoundingClientRect();
            const svgWidth = rect.width;
            const bpPerPx = (browserState.viewEnd - browserState.viewStart) / svgWidth;
            const shift = -dx * bpPerPx;

            const range = browserState.viewEnd - browserState.viewStart;
            browserState.viewStart = Math.max(0, Math.min(browserState.sequence.length - range, browserState.dragStartView + shift));
            browserState.viewEnd = browserState.viewStart + range;

            // Use requestAnimationFrame for smooth dragging
            if (!browserState.renderPending) {
                browserState.renderPending = true;
                requestAnimationFrame(() => {
                    renderSVG();
                    browserState.renderPending = false;
                });
            }
        }
    });

    // Global mouseup to prevent stuck dragging
    document.addEventListener('mouseup', () => {
        if (browserState.isDragging) {
            browserState.isDragging = false;
            svg.style.cursor = 'grab';
        }
    });

    svg.addEventListener('mouseleave', () => {
        if (browserState.isDragging) {
            browserState.isDragging = false;
            svg.style.cursor = 'grab';
        }
        hideTooltip();  // Use hideTooltip function for consistency
    });

    // Set initial cursor
    svg.style.cursor = 'grab';


    // Mouse wheel zoom - cursor-centered, optimized with requestAnimationFrame
    svg.addEventListener('wheel', (e) => {
        e.preventDefault();

        // Safety check
        if (!browserState.sequence || !browserState.minZoom) return;

        const rect = svg.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const svgWidth = rect.width;

        // Calculate which base pair the mouse is over
        const bpPerPx = (browserState.viewEnd - browserState.viewStart) / svgWidth;
        const mouseBP = browserState.viewStart + (mouseX * bpPerPx);

        // Calculate zoom step: Hybrid approach with smoother increments
        // Reduced from 10% to 8% for smoother zooming
        const step = Math.max(0.08, browserState.zoom * 0.08);
        const direction = e.deltaY > 0 ? -1 : 1;

        const newZoom = Math.max(
            browserState.minZoom,
            Math.min(browserState.maxZoom, browserState.zoom + (step * direction))
        );

        // Use stored padding (no recalculation needed)
        const minView = -browserState.padding;
        const maxView = browserState.sequence.length + browserState.padding;

        // Calculate new view range
        const newRange = browserState.sequence.length / newZoom;

        let newViewStart, newViewEnd;

        // At minimum zoom, lock to full padded view (no cursor centering)
        if (newZoom === browserState.minZoom) {
            newViewStart = minView;
            newViewEnd = maxView;
        } else {
            // Cursor-centered zoom for all other zoom levels
            const mouseRatio = mouseX / svgWidth;
            newViewStart = mouseBP - (newRange * mouseRatio);

            // Constrain to valid range
            newViewStart = Math.max(minView, Math.min(maxView - newRange, newViewStart));
            newViewEnd = newViewStart + newRange;
        }

        // Update state
        browserState.zoom = newZoom;
        browserState.viewStart = newViewStart;
        browserState.viewEnd = newViewEnd;

        // Use requestAnimationFrame to debounce rendering
        if (!browserState.renderPending) {
            browserState.renderPending = true;
            requestAnimationFrame(() => {
                renderSVG();
                browserState.renderPending = false;
            });
        }
    });

    // ========== EVENT DELEGATION FOR SVG INTERACTIONS ========== 
    // Instead of attaching listeners to each element (memory leak!),
    // use one listener on the SVG and delegate based on element type

    svg.addEventListener('click', (e) => {
        const target = e.target;

        // Handle guide marker clicks
        if (target.classList.contains('guide-marker')) {
            const guideIdx = parseInt(target.getAttribute('data-guide-index'));
            if (!isNaN(guideIdx)) {
                handleGuideClick(guideIdx);
            }
        }
    });

    svg.addEventListener('mousemove', (e) => {
        // Skip if dragging (handled above)
        if (browserState.isDragging) return;

        const target = e.target;

        // Handle guide markers
        if (target.classList.contains('guide-marker')) {
            target.setAttribute('opacity', '1');

            const guideData = target.getAttribute('data-guide-info');
            if (guideData) {
                try {
                    const info = JSON.parse(guideData);
                    const html = `<strong>Guide ${info.rank}</strong><br/>` + // Display Rank (e.g. #1)
                        `<strong>Position:</strong> ${parseInt(info.position).toLocaleString()}<br/>` +
                        `<strong>Strand:</strong> ${info.strand}<br/>` +
                        `<strong>CNN Efficiency:</strong> ${info.cnnEfficiency}%<br/>` + 
                        `<strong>RNN Efficiency:</strong> ${info.rnnEfficiency}%<br/>` + 
                        `<strong>Sequence:</strong> ${info.sequence}<br/>` +
                        `<strong>GC:</strong> ${info.gc}%` +
                        (info.issues ? `<br/><strong>Issues:</strong> ${info.issues}` : '');
                    showTooltip(e, html);
                } catch (err) {
                    console.error('Error parsing guide data:', err);
                }
            }
            return;
        }

        // Handle exon/CDS elements
        if (target.classList.contains('cds-element') || target.classList.contains('utr-element')) {
            const exonData = target.getAttribute('data-exon-info');
            if (exonData) {
                try {
                    const info = JSON.parse(exonData);
                    const typeLabel = info.isCDS ? 'CDS' : 'UTR';
                    const html = `<strong>${info.geneName}</strong> - Exon ${info.exonNumber} of ${info.totalExons}<br/>` +
                        `<strong>Transcript:</strong> ${info.transcriptId}<br/>` +
                        `<strong>Type:</strong> ${typeLabel}<br/>` +
                        `<strong>Strand:</strong> ${info.strand}<br/>` +
                        `<strong>Position:</strong> ${parseInt(info.start).toLocaleString()} - ${parseInt(info.end).toLocaleString()}<br/>` +
                        `<strong>Length:</strong> ${parseInt(info.length).toLocaleString()} bp` +
                        (info.isCDS ? '<br/><em style="color: #10b981;">✓ Guides designed here</em>' : '');
                    showTooltip(e, html);
                } catch (err) {
                    console.error('Error parsing exon data:', err);
                }
            }
            return;
        }

        // No interactive element - hide tooltip
        hideTooltip();
    });

    // Handle mouse leave for all elements
    svg.addEventListener('mouseout', (e) => {
        const target = e.target;

        // Reset guide markers
        if (target.classList.contains('guide-marker')) {
            target.setAttribute('opacity', '0.85');
        }

        // Hide tooltip when leaving any interactive element
        if (target.classList.contains('guide-marker') ||
            target.classList.contains('cds-element') ||
            target.classList.contains('utr-element')) {
            hideTooltip();
        }
    });

    // Add global mouseleave handler for the entire SVG
    // This ensures tooltip ALWAYS hides when mouse leaves the browser area
    svg.addEventListener('mouseleave', () => {
        hideTooltip();
    });
}

function renderSVG() {
    const svg = browserState.svg;
    const { sequence, guides, exons, geneStart, viewStart, viewEnd } = browserState;

    while (svg.firstChild) svg.removeChild(svg.firstChild);

    const width = svg.getBoundingClientRect().width;
    const height = 380; // Reduced height without title/info bars
    const bpPerPx = (viewEnd - viewStart) / width;
    const viewingBP = Math.round(viewEnd - viewStart);

    // White background
    const bg = createSVGElement('rect', { class: 'bg', x: 0, y: 0, width, height, fill: '#ffffff' });
    svg.appendChild(bg);

    // Optimized Ruler: Target ~10 grid lines for cleaner view
    const targetLines = 10;
    const rawStep = viewingBP / targetLines;
    const magnitude = Math.pow(10, Math.floor(Math.log10(rawStep)));
    const normalizedStep = rawStep / magnitude;

    let step;
    if (normalizedStep < 2) step = 1 * magnitude;
    else if (normalizedStep < 5) step = 2 * magnitude;
    else step = 5 * magnitude;

    const rulerStep = step;

    for (let pos = Math.floor(viewStart / rulerStep) * rulerStep; pos <= viewEnd; pos += rulerStep) {
        const x = (pos - viewStart) / bpPerPx;
        const line = createSVGElement('line', { x1: x, y1: 0, x2: x, y2: height, stroke: '#e5e7eb', 'stroke-width': 1 });
        svg.appendChild(line);

        const label = createSVGElement('text', { x: x + 3, y: 12, fill: '#4a5568', 'font-size': '10' });
        const genomicPos = (browserState.genomicStart || geneStart) + pos;
        label.textContent = genomicPos.toLocaleString();
        svg.appendChild(label);
    }

    // Adjusted Y positions - more compact layout
    renderSequenceTrack(svg, 25, width, bpPerPx);    // Was 65
    renderGeneTrack(svg, 80, width, bpPerPx);        // Was 120

    renderGuideTrack(svg, 180, '+', width, bpPerPx); // Was 230
    renderGuideTrack(svg, 245, '-', width, bpPerPx); // Was 295
}



function renderSequenceTrack(svg, y, width, bpPerPx) {
    const { sequence, exons, geneStart, viewStart, viewEnd } = browserState;
    const h = 50;

    const bg = createSVGElement('rect', { x: 0, y, width, height: h, fill: '#f8f9fa', stroke: '#e5e7eb', 'stroke-width': 1 });
    svg.appendChild(bg);

    const label = createSVGElement('text', { x: 10, y: y + 15, fill: '#1f2937', 'font-size': '13', 'font-weight': 'bold' });
    label.textContent = 'DNA SEQUENCE';
    svg.appendChild(label);

    // Explicit Genomic Directionality Labels
    const leftLabel = createSVGElement('text', { x: 10, y: y + 43, fill: '#64748b', 'font-size': '11', 'font-weight': '800' });
    leftLabel.textContent = "5'"; // Genomic Forward 5'
    svg.appendChild(leftLabel);

    const rightLabel = createSVGElement('text', { x: width - 10, y: y + 43, fill: '#64748b', 'font-size': '11', 'font-weight': '800', 'text-anchor': 'end' });
    rightLabel.textContent = "3'"; // Genomic Forward 3'
    svg.appendChild(rightLabel);

    if (bpPerPx < 2) {
        const start = Math.max(0, Math.floor(viewStart));
        const end = Math.min(sequence.length, Math.ceil(viewEnd));

        for (let i = start; i < end && i < sequence.length; i++) {
            const nuc = sequence[i].toUpperCase();

            // Calculate x position: i is the sequence position (0-based relative coordinate)
            // We need to center the nucleotide within its base pair space
            const baseX = (i - viewStart) / bpPerPx;
            const baseWidth = 1 / bpPerPx;

            const colors = { 'A': '#10b981', 'T': '#ef4444', 'C': '#3b82f6', 'G': '#f59e0b' };
            const color = colors[nuc] || '#6b7280';

            if (baseWidth > 8) {
                // When zoomed in enough to show letters, center the text
                const text = createSVGElement('text', {
                    x: baseX + baseWidth / 2,
                    y: y + 43,
                    fill: color,
                    'font-size': '16',
                    'font-weight': 'bold',
                    'font-family': 'Courier New',
                    'text-anchor': 'middle',  // Center the text horizontally
                    class: 'sequence-base'
                });
                text.textContent = nuc;
                svg.appendChild(text);
            } else {
                // When zoomed out, show colored bars
                const bar = createSVGElement('rect', { x: baseX, y: y + 28, width: Math.max(1, baseWidth), height: 20, fill: color, class: 'sequence-base' });
                svg.appendChild(bar);
            }
        }

        ['A', 'T', 'C', 'G'].forEach((nuc, i) => {
            const colors = { 'A': '#10b981', 'T': '#ef4444', 'C': '#3b82f6', 'G': '#f59e0b' };
            const legendText = createSVGElement('text', { x: width - 90 + (i * 20), y: y + 15, fill: colors[nuc], 'font-size': '10', 'font-weight': 'bold' });
            legendText.textContent = nuc;
            svg.appendChild(legendText);
        });
    } else {
        const warning = createSVGElement('text', { x: width / 2 - 200, y: y + 33, fill: '#6b7280', 'font-size': '12' });
        warning.textContent = '⚠ Zoom in to see nucleotide sequence (need < 2000 bp visible)';
        svg.appendChild(warning);
    }
}


function renderGeneTrack(svg, y, svgWidth, bpPerPx) {
    const { exons, cds, geneStart, sequence, viewStart, viewEnd, geneStrand, geneInfo } = browserState;
    const h = GENE_TRACK_HEIGHT;

    // Track Background
    const trackBg = createSVGElement('rect', { x: 0, y, width: svgWidth, height: h, fill: '#f8fafc', stroke: '#e2e8f0', 'stroke-width': 1 });
    svg.appendChild(trackBg);

    // Track Label
    const label = createSVGElement('text', { x: 10, y: y + 18, fill: '#475569', 'font-size': '12', 'font-weight': '700', 'font-family': 'sans-serif' });
    label.textContent = `Gene Structure (${geneStrand === '+' ? 'Forward >' : '< Reverse'})`;
    svg.appendChild(label);

    const centerY = y + h / 2;
    const intronHeight = 3; // Thicker intron line for visibility

    // Calculate actual gene span from exons (first exon start to last exon end)
    if (exons && exons.length > 0) {
        const sortedExons = [...exons].sort((a, b) => a.start - b.start);
        const geneStartPos = sortedExons[0].start;
        const geneEndPos = sortedExons[sortedExons.length - 1].end;

        // Convert to screen coordinates
        const geneX1 = Math.max(0, (geneStartPos - viewStart) / bpPerPx);
        const geneX2 = Math.min(svgWidth, (geneEndPos - viewStart) / bpPerPx);

        // Only draw if gene is visible in current view
        if (geneX2 > 0 && geneX1 < svgWidth) {
            // Draw intron backbone (only between first and last exon)
            const geneLine = createSVGElement('line', {
                x1: geneX1, y1: centerY, x2: geneX2, y2: centerY,
                stroke: '#f87171', 'stroke-width': intronHeight
            });
            svg.appendChild(geneLine);

            // Add Directional Chevrons to Introns (only within gene span)
            const chevronSpacing = 50; // px between arrows
            for (let cx = geneX1 + 20; cx < geneX2 - 10; cx += chevronSpacing) {
                const points = geneStrand === '+'
                    ? `${cx},${centerY - 4} ${cx + 5},${centerY} ${cx},${centerY + 4}` // >
                    : `${cx},${centerY - 4} ${cx - 5},${centerY} ${cx},${centerY + 4}`; // <

                const arrow = createSVGElement('polyline', {
                    points: points,
                    fill: 'none',
                    stroke: '#ef4444',
                    'stroke-width': 2,
                    opacity: 0.9
                });
                svg.appendChild(arrow);
            }
        }
    }

    const cdsHeight = 16;  // Thick for coding
    const utrHeight = 10;  // Thinner for non-coding

    // Unified Color Palette (Blue for exons)
    const geneColor = '#3b82f6';     // Blue 500
    const exonStroke = '#2563eb';   // Blue 600 - Border

    const transcriptId = browserState.transcriptId || 'N/A';

    if (cds && cds.length > 0) {
        exons.forEach((exon, exonIdx) => {
            const exonStart = exon.start;
            const exonEnd = exon.end;

            if (exonEnd >= viewStart && exonStart <= viewEnd) {
                const exonNumber = geneStrand === '+' ? (exonIdx + 1) : (exons.length - exonIdx);
                const strandSymbol = geneStrand === '+' ? '+' : '-';
                const geneName = geneInfo?.display_name || geneInfo?.name || geneInfo?.symbol || 'Gene';
                const exonLength = exonEnd - exonStart + 1;

                // Get genomic offset for coordinate display
                const genomicOffset = browserState.genomicStart || geneStart || 0;
                const genomicExonStart = genomicOffset + exonStart;
                const genomicExonEnd = genomicOffset + exonEnd;

                // Get transcript ID from multiple sources
                const actualTranscriptId = browserState.transcriptId || geneInfo?.transcriptId || geneInfo?.canonical_transcript || 'N/A';

                // 1. Render FULL exon (Base Layer)
                let x1 = (exonStart - viewStart) / bpPerPx;
                let x2 = (exonEnd - viewStart) / bpPerPx;

                x1 = Math.max(0, x1);
                if (x2 > svgWidth) x2 = svgWidth;
                let width = Math.max(3, x2 - x1);

                // Complete exon info for tooltip (UTR element)
                const utrExonInfo = JSON.stringify({
                    geneName: geneName,
                    transcriptId: actualTranscriptId,
                    exonNumber: exonNumber,
                    totalExons: exons.length,
                    isCDS: false,
                    strand: strandSymbol,
                    start: genomicExonStart,
                    end: genomicExonEnd,
                    length: exonLength
                });

                const utrRect = createSVGElement('rect', {
                    x: x1, y: centerY - utrHeight / 2,
                    width: width, height: utrHeight,
                    fill: geneColor, stroke: 'none',
                    rx: 2,
                    class: 'utr-element',
                    'data-exon-info': utrExonInfo
                });
                svg.appendChild(utrRect);

                // 2. Render CDS on top (Foreground Layer - same color, just thicker)
                const overlappingCDS = cds.filter(c => !(c.end < exonStart || c.start > exonEnd));
                overlappingCDS.forEach(c => {
                    const cStart = Math.max(c.start, exonStart);
                    const cEnd = Math.min(c.end, exonEnd);

                    if (cEnd >= cStart) {
                        let cx1 = (cStart - viewStart) / bpPerPx;
                        let cx2 = (cEnd - viewStart) / bpPerPx;

                        cx1 = Math.max(0, cx1);
                        if (cx2 > svgWidth) cx2 = svgWidth;
                        const cWidth = Math.max(3, cx2 - cx1);

                        // Complete exon info for tooltip (CDS element)
                        const genomicCDSStart = genomicOffset + cStart;
                        const genomicCDSEnd = genomicOffset + cEnd;
                        const cdsExonInfo = JSON.stringify({
                            geneName: geneName,
                            transcriptId: actualTranscriptId,
                            exonNumber: exonNumber,
                            totalExons: exons.length,
                            isCDS: true,
                            strand: strandSymbol,
                            start: genomicCDSStart,
                            end: genomicCDSEnd,
                            length: cEnd - cStart + 1
                        });

                        const cdsRect = createSVGElement('rect', {
                            x: cx1, y: centerY - cdsHeight / 2,
                            width: cWidth, height: cdsHeight,
                            fill: geneColor, stroke: exonStroke, 'stroke-width': 1,
                            rx: 2,
                            class: 'cds-element',
                            'data-exon-info': cdsExonInfo
                        });
                        svg.appendChild(cdsRect);
                    }
                });
            }
        });
    } else {
        // Fallback: No CDS info
        exons.forEach((exon, exonIdx) => {
            if (exon.end >= viewStart && exon.start <= viewEnd) {
                const x1 = (exon.start - viewStart) / bpPerPx;
                const x2 = (exon.end - viewStart) / bpPerPx;
                const width = Math.max(3, x2 - x1);

                const rect = createSVGElement('rect', {
                    x: x1, y: centerY - utrHeight / 2, width: width, height: utrHeight,
                    fill: geneColor, stroke: exonStroke, 'stroke-width': 1,
                    rx: 2, class: 'exon-element'
                });
                svg.appendChild(rect);
            }
        });
    }
}


function renderGuideTrack(svg, y, strand, width, bpPerPx) {
    const { guides, viewStart, viewEnd } = browserState;
    const h = GUIDE_TRACK_HEIGHT;

    // Filter by genomic strand
    const strandGuides = guides.filter(g => g.strand === strand);

    // Subtle track background for grouping
    const trackBg = createSVGElement('rect', { x: 0, y: y + 4, width: width, height: h - 4, fill: '#f8fafc', stroke: '#f1f5f9', 'stroke-width': 1, rx: 4 });
    svg.appendChild(trackBg);

    // Track biological direction indicators
    const leftDir = createSVGElement('text', { x: 10, y: y + 16, fill: '#94a3b8', 'font-size': '10', 'font-weight': '800' });
    leftDir.textContent = strand === '+' ? "5' (+)" : "3' (-)";
    svg.appendChild(leftDir);

    const rightDir = createSVGElement('text', { x: width - 10, y: y + 16, fill: '#94a3b8', 'font-size': '10', 'font-weight': '800', 'text-anchor': 'end' });
    rightDir.textContent = strand === '+' ? "3'" : "5'";
    svg.appendChild(rightDir);

    // Collect visible guides with their screen positions
    const visibleGuides = [];
    const config = PROTEIN_CONFIG[currentProtein];

    strandGuides.forEach((guide, idx) => {
        const globalIdx = guides.indexOf(guide);
        const guideStart = guide.position;
        const guideEnd = guideStart + config.spacerLen + config.pamLen;

        if (guideEnd >= viewStart && guideStart <= viewEnd) {
            const x = (guideStart - viewStart) / bpPerPx;
            const w = Math.max(3, (guideEnd - guideStart) / bpPerPx);

            visibleGuides.push({
                guide,
                globalIdx,
                x,
                w,
                row: 0
            });
        }
    });

    // Stacking algorithm
    const MAX_ROWS = 4;
    const ROW_HEIGHT = 14;
    const rowOccupancy = Array(MAX_ROWS).fill(null).map(() => []);

    visibleGuides.forEach(vg => {
        let assignedRow = 0;

        for (let row = 0; row < MAX_ROWS; row++) {
            const overlaps = rowOccupancy[row].some(occupied => {
                return !(vg.x + vg.w + 2 < occupied.start || vg.x - 2 > occupied.end);
            });

            if (!overlaps) {
                assignedRow = row;
                break;
            }
        }

        rowOccupancy[assignedRow].push({ start: vg.x, end: vg.x + vg.w });

        rowOccupancy.forEach(row => {
            const filtered = row.filter(occupied => occupied.end + 10 >= vg.x);
            row.length = 0;
            row.push(...filtered);
        });

        vg.row = assignedRow;
    });

    // Render guides
    const baseY = y + 24;
    const viewingBP = viewEnd - viewStart;
    const showPAMText = viewingBP < 1000;

    visibleGuides.forEach(vg => {
        const { guide, globalIdx, row } = vg;

        const guideStart = guide.position;
        const config = PROTEIN_CONFIG[currentProtein];
        const isForward = guide.strand === '+';

        let spacerStart, spacerEnd, pamStart, pamEnd;

        if (config.pamOrientation === '3prime') {
            // Cas9: PAM is 3' of spacer
            if (isForward) {
                // Forward: guide.position points to spacer start
                spacerStart = guideStart;
                spacerEnd = guideStart + config.spacerLen;
                pamStart = spacerEnd;
                pamEnd = pamStart + config.pamLen;
            } else {
                // Reverse: guide.position points to genomic 5' end (which is PAM start)
                pamStart = guideStart;
                pamEnd = guideStart + config.pamLen;
                spacerStart = pamEnd;
                spacerEnd = spacerStart + config.spacerLen;
            }
        } else {
            // TnpB: PAM is 5' of spacer
            if (isForward) {
                // Forward: genomic order is [PAM][SPACER]
                pamStart = guideStart;
                pamEnd = guideStart + config.pamLen;
                spacerStart = pamEnd;
                spacerEnd = spacerStart + config.spacerLen;
            } else {
                // Reverse: genomic order is [SPACER][PAM]
                // guide.position points to genomic 5' end (which is spacer start)
                spacerStart = guideStart;
                spacerEnd = guideStart + config.spacerLen;
                pamStart = spacerEnd;
                pamEnd = pamStart + config.pamLen;
            }
        }

        const spacerX = (spacerStart - viewStart) / bpPerPx;
        const spacerWidth = Math.max(3, (spacerEnd - spacerStart) / bpPerPx);
        
        const pamX = (pamStart - viewStart) / bpPerPx;
        const pamWidth = Math.max(3, (pamEnd - pamStart) / bpPerPx);

        const guideY = baseY + (row * ROW_HEIGHT);

        const isSelected = browserState.selectedGuide === globalIdx;
        
        // Efficiency-based Coloring
        const eff = guide.efficiency !== undefined ? parseFloat(guide.efficiency) : 0;
        let fillColor = '#ef4444'; // Low (<40) - Red
        if (eff >= 60) fillColor = '#10b981'; // High (>=60) - Green
        else if (eff >= 40) fillColor = '#f59e0b'; // Medium (>=40) - Yellow
        
        if (isSelected) fillColor = '#3b82f6'; // Selected - Blue

        let sequenceDisplay;
        if (config.pamOrientation === '3prime') {
            // Cas9: Biologically Spacer-PAM
            sequenceDisplay = `${guide.spacer} | ${guide.pam}`;
        } else {
            // TnpB: Biologically PAM-Spacer
            sequenceDisplay = `${guide.pam} | ${guide.spacer}`;
        }

        const genomicPos = (browserState.genomicStart || 0) + guide.position;
        
        // Calculate Rank based on current sort/filter
        const rankIdx = window.filteredGuides ? window.filteredGuides.indexOf(guide) : -1;
        const rankDisplay = rankIdx !== -1 ? `#${rankIdx + 1}` : '-';

        const guideInfo = JSON.stringify({
            index: globalIdx,
            rank: rankDisplay,
            efficiency: eff.toFixed(1),
            cnnEfficiency: (guide.cnnEfficiency || 0).toFixed(1),
            rnnEfficiency: (guide.rnnEfficiency || 0).toFixed(1),
            position: genomicPos,
            strand: guide.strand,
            sequence: sequenceDisplay,
            gc: guide.gcContent,
            quality: guide.quality.score,
            rating: guide.quality.rating,
            issues: guide.quality.issues.length > 0 ? guide.quality.issues.join(', ') : null
        });

        // 1. Render PAM rect (Visual only)
        const pamRect = createSVGElement('rect', {
            x: pamX, y: guideY, width: pamWidth, height: 12,
            fill: '#fee2e2', stroke: '#1f2937',
            'stroke-width': 0.5,
            rx: 2,
            opacity: 0.8,
            style: 'pointer-events: none;'
        });
        svg.appendChild(pamRect);

        // 2. Render Spacer rect (Interactive)
        const rect = createSVGElement('rect', {
            x: spacerX, y: guideY, width: spacerWidth, height: 12,
            fill: fillColor, stroke: isSelected ? '#d97706' : '#1f2937',
            'stroke-width': isSelected ? 2 : 0.5,
            rx: 2, class: 'guide-marker',
            opacity: 0.85,
            'data-guide-index': globalIdx,
            'data-guide-info': guideInfo
        });

        rect.style.cursor = 'pointer';
        svg.appendChild(rect);

        if (showPAMText) {
            const pamTextY = guideY + 9;
            const baseWidth = 1 / bpPerPx;


            // For reverse strand, guide.pam is reverse complement
            // We need to show the actual genomic sequence
            const pamToDisplay = isForward ? guide.pam : reverseComplement(guide.pam);
            for (let pamIdx = 0; pamIdx < pamToDisplay.length; pamIdx++) {
                const charPos = pamStart + pamIdx;
                const baseX = (charPos - viewStart) / bpPerPx;
                const charCenterX = baseX + baseWidth / 2;

                const pamChar = createSVGElement('text', {
                    x: charCenterX,
                    y: pamTextY,
                    fill: '#e53e3e',
                    'font-size': '9',
                    'font-weight': 'bold',
                    'font-family': 'Courier New, monospace',
                    'text-anchor': 'middle'
                });
                pamChar.textContent = pamToDisplay[pamIdx];
                pamChar.style.pointerEvents = 'none';
                svg.appendChild(pamChar);
            }
        }
    });
}




function showTooltip(e, html) {
    let tooltip = document.getElementById('tooltip');

    if (!tooltip) {
        console.error('Tooltip element not found!');
        return;
    }

    // Move tooltip to body if it's not there (to avoid overflow:hidden clipping)
    if (tooltip.parentNode !== document.body) {
        document.body.appendChild(tooltip);
    }

    tooltip.innerHTML = html;
    tooltip.classList.add('show');

    // Use fixed positioning for reliable viewport coordinates
    tooltip.style.position = 'fixed';
    tooltip.style.zIndex = '10000';
    tooltip.style.display = 'block'; // Force display

    // Get dimensions
    const rect = tooltip.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const cursorX = e.clientX;
    const cursorY = e.clientY;
    const offset = 15; // Distance from cursor

    // Default: Right-Bottom
    let left = cursorX + offset;
    let top = cursorY + offset;

    // Horizontal: Flip to left if overflowing right
    if (left + rect.width > viewportWidth - 10) {
        left = cursorX - rect.width - offset;
    }

    // Vertical: Flip to top if overflowing bottom
    if (top + rect.height > viewportHeight - 10) {
        top = cursorY - rect.height - offset;
    }

    // Safety Clamp: Ensure it never goes off-screen (left/top edges)
    if (left < 10) left = 10;
    if (top < 10) top = 10;

    // Safety Clamp: Ensure it never goes off-screen (right/bottom edges)
    if (left + rect.width > viewportWidth) {
        left = viewportWidth - rect.width - 10;
    }
    if (top + rect.height > viewportHeight) {
        top = viewportHeight - rect.height - 10;
    }

    tooltip.style.left = left + 'px';
    tooltip.style.top = top + 'px';
}

function hideTooltip() {
    const tooltip = document.getElementById('tooltip');
    if (tooltip) {
        tooltip.classList.remove('show');
        tooltip.style.display = 'none'; // Force hide
    }
}

function handleGuideClick(idx) {
    // Toggle selection state
    browserState.selectedGuide = idx === browserState.selectedGuide ? null : idx;

    let pageChanged = false;

    // 1. Smart Pagination: Switch page if needed
    if (browserState.selectedGuide !== null && window.filteredGuides) {
        const guideObj = browserState.guides[idx];
        const filteredIndex = window.filteredGuides.indexOf(guideObj);

        if (filteredIndex !== -1) {
            const targetPage = Math.ceil((filteredIndex + 1) / window.pageSize);
            if (targetPage !== window.currentPage) {
                window.currentPage = targetPage;
                renderGuides(); // Re-render table/cards
                updatePaginationInfo();
                pageChanged = true;
            }
        }
    }

    // 2. Highlight Guide Cards (Browser View)
    document.querySelectorAll('.guide-card').forEach((card) => {
        const cardIdx = parseInt(card.getAttribute('data-guide-index'));
        if (!isNaN(cardIdx)) {
            card.classList.remove('selected');
            if (cardIdx === idx) card.classList.add('selected');
        }
    });

    // 3. Highlight Table Rows (Table View)
    const highlightRows = () => {
        const rows = document.querySelectorAll('.guides-table tbody tr');

        // First, clear ALL highlights
        rows.forEach(row => row.classList.remove('selected-row'));

        // Then find and highlight the target
        if (browserState.selectedGuide !== null) {
            let found = false;
            rows.forEach((row) => {
                const rowIdx = parseInt(row.getAttribute('data-index'));
                if (rowIdx === idx) {
                    row.classList.add('selected-row');
                    // Scroll to the table row
                    row.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    found = true;
                }
            });
        }
    };

    if (pageChanged) {
        // If page changed, we MUST wait for DOM update
        requestAnimationFrame(() => {
            highlightRows();
            // Retry for safety
            setTimeout(highlightRows, 50);
        });
    } else {
        // If same page, run IMMEDIATELY (synchronous)
        highlightRows();
    }

    // 4. Scroll Card View if visible
    if (browserState.selectedGuide !== null) {
        const card = document.querySelector(`.guide-card[data-guide-index='${idx}']`);
        if (card) card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    renderSVG();
}

// updateZoom() function removed - obsolete (had view-locking bug + slider refs)

function updateZoomDisplay() {
    const viewingBP = Math.round(browserState.viewEnd - browserState.viewStart);
    document.getElementById('zoomDisplay').textContent = `${browserState.zoom.toFixed(1)} x(${viewingBP.toLocaleString()} bp)`;
}

// adjustZoom() function removed - obsolete (zoom buttons removed, used deleted updateZoom())

function jumpToGuide() {
    const idx = parseInt(document.getElementById('guideSelector').value);
    if (!isNaN(idx)) {
        const guide = browserState.guides[idx];
        const center = guide.position + 11;
        const range = browserState.viewEnd - browserState.viewStart;
        browserState.viewStart = Math.max(0, center - range / 2);
        browserState.viewEnd = Math.min(browserState.sequence.length, browserState.viewStart + range);
        handleGuideClick(idx);
        renderSVG();
    }
}

/**
 * Jump to and highlight a guide in the genome browser (called from table button)
 */
function jumpToGuideFromTable(idx) {
    const guide = browserState.guides[idx];
    if (!guide) return;

    const guideCenter = guide.position + 11;  // Center of guide

    // Smart zoom: 250bp view for clear visualization
    const optimalViewRange = 250;
    browserState.viewStart = Math.max(0, guideCenter - optimalViewRange / 2);
    browserState.viewEnd = Math.min(browserState.sequence.length,
        browserState.viewStart + optimalViewRange);

    // Update zoom level to match new view
    browserState.zoom = browserState.sequence.length / (browserState.viewEnd - browserState.viewStart);

    // Set selection state directly (don't toggle)
    browserState.selectedGuide = idx;

    // Re-render SVG to show highlighted guide
    renderSVG();

    // Scroll to browser section
    const section = document.getElementById('browserSection');
    if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function resetView() {
    // Reset to initial view with 3% padding (using stored padding)
    browserState.viewStart = -browserState.padding;
    browserState.viewEnd = browserState.sequence.length + browserState.padding;

    // Reset to minimum zoom (full padded view)
    browserState.zoom = browserState.minZoom;

    // Clear selection
    browserState.selectedGuide = null;
    document.querySelectorAll('.guide-card').forEach(card => card.classList.remove('selected'));

    // Also clear table row selection
    document.querySelectorAll('.guides-table tbody tr').forEach(row => row.classList.remove('selected-row'));

    renderSVG();
}

function exportSVG() {
    const svg = browserState.svg;
    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svg);
    const blob = new Blob([svgString], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `genome_browser_${document.getElementById('geneName').textContent || 'export'}.svg`;
    a.click();
    URL.revokeObjectURL(url);
}

function setLoading(loading) {
    document.getElementById('searchBtn').disabled = loading;
    document.getElementById('btnText').style.display = loading ? 'none' : 'block';
    document.getElementById('btnLoader').style.display = loading ? 'block' : 'none';
}

function showError(msg) {
    const err = document.getElementById('errorMsg');
    err.textContent = msg;
    err.classList.add('show');
}

function hideError() {
    document.getElementById('errorMsg').classList.remove('show');
}

function hideResults() {
    const r = document.getElementById('results');
    if (r) {
        r.style.display = 'none';
        r.style.visibility = '';  // clear the hidden-during-render flag
    }
}

// ========== Export Functions ========== 

/**
 * Export guides to CSV format for easy import into spreadsheets
 */
function exportCSV() {
    // Export the currently visible (sorted/filtered) list
    const guidesToExport = window.filteredGuides || window.allGuides;

    if (!guidesToExport || guidesToExport.length === 0) {
        alert('No guides to export');
        return;
    }

    const geneName = document.getElementById('geneName').textContent || 'gene';
    
    // Updated Headers including Efficiency and Mismatch Counts
    const headers = [
        'Rank', 
        'Sequence', 
        'PAM', 
        'Position', 
        'Strand', 
        'GC%', 
        'CNN Eff (%)',
        'RNN Eff (%)',
        'Avg Eff (%)', 
        'MM0', 
        'MM1', 
        'MM2', 
        'MM3', 
        'Region', 
        'Exon ID',
        'Issues'
    ];

    let csv = headers.join(',') + '\n';

    guidesToExport.forEach((guide, idx) => {
        const mm = guide.offTargetCounts || {0:0, 1:0, 2:0, 3:0};
        const eff = guide.efficiency !== undefined ? parseFloat(guide.efficiency).toFixed(2) : '0.00';
        const cnnEff = guide.cnnEfficiency !== undefined ? parseFloat(guide.cnnEfficiency).toFixed(2) : '0.00';
        const rnnEff = guide.rnnEfficiency !== undefined ? parseFloat(guide.rnnEfficiency).toFixed(2) : '0.00';
        
        const row = [
            idx + 1, // Rank
            guide.spacer,
            guide.pam,
            guide.genomicPosition,
            guide.strand,
            guide.gcContent,
            cnnEff,
            rnnEff,
            eff,
            mm[0] || 0,
            mm[1] || 0,
            mm[2] || 0,
            mm[3] || 0,
            guide.regionType || 'Unknown',
            guide.exonId || '-',
            `"${(guide.quality?.issues || []).concat(guide.quality?.warnings || []).join('; ')}"`
        ];
        csv += row.join(',') + '\n';
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${geneName}_guides_ranked.csv`;
    a.click();
    URL.revokeObjectURL(url);
}

/**
 * Export guides to FASTA format for bioinformatics tools
 */
function exportFASTA() {
    // Export the currently visible (sorted/filtered) list
    const guidesToExport = window.filteredGuides || window.allGuides;

    if (!guidesToExport || guidesToExport.length === 0) {
        alert('No guides to export');
        return;
    }

    const geneName = document.getElementById('geneName').textContent || 'gene';
    let fasta = '';

    guidesToExport.forEach((guide, idx) => {
        const eff = guide.efficiency !== undefined ? parseFloat(guide.efficiency).toFixed(2) : '0.00';
        const header = `>rank_${idx + 1}_efficiency_${eff} pos:${guide.genomicPosition} strand:${guide.strand} region:${guide.regionType}`;
        const seq = guide.strand === '+' ? (guide.spacer + guide.pam) : (guide.pam + guide.spacer); // NOTE: This is incorrect for reverse strand, should be reverse complement of (pam+spacer)
        fasta += `${header}\n${seq}\n`;
    });

    const blob = new Blob([fasta], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${geneName} _guides.fasta`;
    a.click();
    URL.revokeObjectURL(url);
}

/**
 * Sort guides by specified criteria
 */
function sortGuides() {
    // Sort dropdown was removed from the UI — fall back to the default
    // "Exons first, then by efficiency" ordering, which matches what the
    // backend BED endpoint produces so the table and UCSC ranks line up.
    const criteria = document.getElementById('sortSelect')?.value || 'efficiency';

    if (!window.filteredGuides) return;

    const sorted = [...window.filteredGuides];

    switch (criteria) {
        case 'efficiency':
            // Custom Sort: Exons first, then by Efficiency
            sorted.sort((a, b) => {
                const isExonA = a.regionType === 'Exon' || a.regionType === 'CDS';
                const isExonB = b.regionType === 'Exon' || b.regionType === 'CDS';
                
                if (isExonA && !isExonB) return -1;
                if (!isExonA && isExonB) return 1;
                
                // If region type priority is same, sort by efficiency
                return (b.efficiency || 0) - (a.efficiency || 0);
            });
            break;
        case 'quality':
            sorted.sort((a, b) => b.quality.score - a.quality.score); // High to low
            break;
        case 'position':
            sorted.sort((a, b) => a.genomicPosition - b.genomicPosition); // Low to high
            break;
        case 'gc':
            // Optimal GC (40-60) first, then by proximity to 50%
            sorted.sort((a, b) => {
                const gcA = parseFloat(a.gcContent);
                const gcB = parseFloat(b.gcContent);
                const distA = Math.abs(gcA - 50);
                const distB = Math.abs(gcB - 50);
                return distA - distB;
            });
            break;
    }

    window.filteredGuides = sorted;
    window.currentPage = 1;
    renderGuides();
}

// ========== Window Event Listeners ========== 

// Handle window resize - redraw SVG to fit new dimensions
window.addEventListener('resize', () => {
    if (browserState.svg && browserState.sequence) {
        renderSVG();
    }
});

// Enter key triggers search
document.getElementById('geneInput').addEventListener('keypress', e => {
    if (e.key === 'Enter') searchGene();
});

/**
 * Call backend to analyze off-targets for all guides in batch
 */
async function analyzeGuidesBatch(guides) {
    if (guides.length === 0) return;

    // Prepare payload
    const config = PROTEIN_CONFIG[currentProtein] || {};

    const payload = {
        guides: guides.map(g => ({
            id: g.id,
            pam: g.pam,
            guide: g.spacer
        })),
        mismatches: 3,
        pamOrientation: config.pamOrientation || '5prime',
        genome: currentGenome
    };

    const response = await fetch(API_BASE_URL + '/api/analyze_guides_batch', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
    });

    if (!response.ok) {
        const errText = await response.text();
        console.error('Batch analysis failed:', errText);
        alert(`Off-target analysis failed: ${errText}`);
        throw new Error('Off-target analysis failed');
    }

    const data = await response.json();
    if (data.success && data.results) {
        // Process results and add counts to guides
        guides.forEach(g => {
            const rawResults = data.results[g.id] || [];

            // Filter out self-hits based on Chromosome and Position
            // Cas-OFFinder is 0-based, Ensembl/Guide is 1-based (approx)
            // Normalize chromosome check (handle 'chr17' vs '17')
            const geneChr = String(window.currentGeneInfo.chromosome).replace(/^chr/, '');

            const filteredResults = rawResults.filter(ot => {
                const otChr = String(ot.chromosome).replace(/^chr/, '');

                // Get PAM length dynamically from current protein config
                const config = PROTEIN_CONFIG[currentProtein] || {};
                const pamLen = config.pamLen || 4;
                const spacerLen = config.spacerLen || 20;
                const totalLen = pamLen + spacerLen;

                // Self-hit definition: Same Chr, Same Strand, Position within guide region, 0 mismatches
                // Cas-OFFinder returns 0-based positions
                // Our genomicPosition is also calculated from geneStart (which is 1-based) + i (0-based offset) = 1-based result
                // So we need to convert to 0-based for comparison
                const guideStart = g.genomicPosition - 1;  // Convert to 0-based
                const guideEnd = guideStart + totalLen;  // Full length including PAM

                // Debug logging for first few off-targets
                if (rawResults.indexOf(ot) < 3) {
                    console.log(`Checking off-target #${rawResults.indexOf(ot)}:`, {
                        otChr: otChr,
                        geneChr: geneChr,
                        otPosition: ot.position,
                        guidePosition: g.genomicPosition,
                        guideStart: guideStart,
                        guideEnd: guideEnd,
                        otStrand: ot.strand,
                        guideStrand: g.strand,
                        mismatches: ot.mismatches,
                        pamLen: pamLen,
                        totalLen: totalLen,
                        positionDiff: Math.abs(ot.position - guideStart)
                    });
                }

                if (ot.mismatches === 0 &&
                    otChr === geneChr &&
                    ot.strand === g.strand &&
                    ot.position >= (guideStart - 5) &&
                    ot.position <= (guideEnd + 5)) {
                    console.log(`✓ Filtering out on-target: chr${otChr}:${ot.position} (guide at chr${geneChr}:${g.genomicPosition}, 0-based: ${guideStart})`);
                    return false; // Skip this (it's the guide itself)
                }
                return true; // Keep real off-targets
            });

            g.offTargets = filteredResults; // Store CLEAN list for Info page

            // Count mismatches from CLEAN list
            g.offTargetCounts = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0 };
            filteredResults.forEach(ot => {
                if (ot.mismatches <= 3) {
                    g.offTargetCounts[ot.mismatches]++;
                }
            });
        });
    }
}

// ============================================================ 
// JOB EXECUTION HELPERS (Client-Side Worker)
// ============================================================ 

async function executeGeneSearch(symbol, genome, protein) {
    currentGenome = genome;
    currentProtein = protein;

    // 1. Get Gene Info
    const geneInfo = await getGeneInfo(symbol);

    // 2. Get CDS with transcript ID FIRST
    const cdsData = await getCDS(geneInfo.id);
    const transcriptId = cdsData.transcriptId;

    let sequence, sequenceStart, sequenceEnd;

    // CRITICAL: Use canonical TRANSCRIPT boundaries, not gene boundaries
    // This ensures the sequence matches the exon structure exactly
    if (cdsData.canonical) {
        sequenceStart = cdsData.canonical.start;
        sequenceEnd = cdsData.canonical.end;
        console.log(`Using canonical transcript boundaries: ${sequenceStart}-${sequenceEnd}`);
    } else if (transcriptId) {
        // Fallback: get transcript boundaries
        const transcriptInfo = await getTranscriptInfo(transcriptId);
        sequenceStart = transcriptInfo.start;
        sequenceEnd = transcriptInfo.end;
    } else {
        // Last resort: use gene boundaries
        sequenceStart = geneInfo.start;
        sequenceEnd = geneInfo.end;
    }

    // 3. Fetch GENOMIC sequence for the transcript region
    const chr = geneInfo.chromosome;
    const genomeConfig = GENOME_CONFIG[currentGenome];
    const species = genomeConfig.ensembl;
    const apiBase = genomeConfig.api || ENSEMBL_API;
    const regionURL = `${apiBase}/sequence/region/${species}/${chr}:${sequenceStart}..${sequenceEnd}:1?content-type=application/json`;

    console.log(`Fetching GENOMIC sequence from ${sequenceStart} to ${sequenceEnd} using ${apiBase}`);

    const seqResponse = await fetch(regionURL);
    if (!seqResponse.ok) throw new Error('Failed to fetch sequence');
    const seqData = await seqResponse.json();
    sequence = seqData.seq;

    // 4. Get exons from canonical transcript or fetch if missing
    let exons;
    if (cdsData.canonical && cdsData.canonical.Exon) {
        // Use exons from canonical transcript
        exons = cdsData.canonical.Exon.map(e => ({
            id: e.id,
            start: e.start - sequenceStart,
            end: e.end - sequenceStart
        }));
    } else if (cdsData.transcriptId) {
        // Fallback: fetch from overlap API
        const transcriptResponse = await fetch(`${apiBase}/overlap/id/${cdsData.transcriptId}?feature=exon;content-type=application/json`);
        if (transcriptResponse.ok) {
            const exonData = await transcriptResponse.json();
            exons = exonData
                .filter(e => e.Parent === cdsData.transcriptId || e.transcript_id === cdsData.transcriptId)
                .map(e => ({ id: e.id, start: e.start - sequenceStart, end: e.end - sequenceStart }));
        } else {
            const allExons = await getExons(geneInfo.id);
            exons = allExons.map(e => ({ ...e, start: e.start - sequenceStart, end: e.end - sequenceStart }));
        }
    } else {
        const allExons = await getExons(geneInfo.id);
        exons = allExons.map(e => ({ ...e, start: e.start - sequenceStart, end: e.end - sequenceStart }));
    }

    // 5. Convert CDS to relative coordinates
    const relativeCDS = cdsData.cds.map(c => ({
        ...c,
        start: c.start - sequenceStart,
        end: c.end - sequenceStart
    }));

    // 6. Find Guides
    const geneStrandSymbol = geneInfo.strand === 1 ? '+' : '-';
    let guides = findAllGuides(sequence, relativeCDS.length > 0 ? relativeCDS : [], exons, sequenceStart, currentProtein, geneStrandSymbol);

    // Assign IDs locally
    if (guides.length > 0) {
        guides.forEach((g, i) => g.id = `guide_${i}`);
    }

    const alignedGeneInfo = { ...geneInfo, start: 0, end: sequence.length - 1, genomicStart: sequenceStart, genomicEnd: sequenceEnd, transcriptId: transcriptId };

    return {
        geneInfo: alignedGeneInfo,
        guides: guides,
        exons: exons,
        cds: relativeCDS,
        sequence: sequence,
        browserState: {
            transcriptId: transcriptId,
            genomicStart: sequenceStart
        }
    };
}

async function executeSequenceSearch(sequence, name, genome, protein) {
    currentGenome = genome;
    currentProtein = protein;

    const geneInfo = {
        symbol: name || 'Custom Sequence',
        id: 'custom_sequence',
        displayLabel: name || 'Custom Sequence',
        assembly_name: genome,
        start: 0,
        end: sequence.length - 1,
        genomicStart: 1,
        genomicEnd: sequence.length,
        strand: 1,
        seq_region_name: 'custom',
        chromosome: 'custom',
        description: `Custom pasted sequence (${sequence.length} bp)`
    };

    const relativeCDS = [];
    const exons = [];
    const sequenceStart = 1;

    let guides = findAllGuides(sequence, relativeCDS, exons, sequenceStart, currentProtein, '+');

    if (guides.length > 0) {
        guides.forEach((g, i) => g.id = `guide_${i}`);
    }

    return {
        geneInfo: geneInfo,
        guides: guides,
        exons: exons,
        cds: relativeCDS,
        sequence: sequence,
        browserState: {
            transcriptId: null,
            genomicStart: sequenceStart
        }
    };
}


/**
 * Open off-target analysis page with data via POST
 * Uses JS-created form to avoid HTML attribute quoting issues with large JSON
 */
function openOffTargetPage(index) {
    const guide = window.filteredGuides[index];
    if (!guide) {
        console.error('Guide not found at index', index);
        return;
    }

    // Create form dynamically
    const form = document.createElement('form');
    form.method = 'POST';
    form.action = '/offtargets';
    form.target = '_blank';

    const fields = {
        pam: guide.pam,
        guide: guide.spacer,
        mismatches: 4,
        guide_rank: index + 1,  // Guide number in the results table
        // Context for Primers and Genome Browser
        genome: window.currentGeneInfo?.assembly_name || currentGenome,
        chromosome: window.currentGeneInfo?.chromosome,
        position: guide.genomicPosition, // 1-based start
        strand: guide.strand,
        // Display metadata for the page header
        gene_symbol: (window.currentGeneInfo?.symbol || window.currentGeneInfo?.displayLabel || ''),
        cnn: guide.cnnEfficiency,
        rnn: guide.rnnEfficiency,
        gc: guide.gcContent,
        region_type: guide.regionType || '',
        exon_id: guide.exonId || '',
        cached_results: JSON.stringify(guide.offTargets || []),
        primers: JSON.stringify(guide.primers || null)
    };

    console.log('Opening off-target page with:', {
        pam: guide.pam,
        spacer: guide.spacer,
        strand: guide.strand,
        position: guide.genomicPosition
    });
    
    for (const [key, value] of Object.entries(fields)) {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = key;
        input.value = value;
        form.appendChild(input);
    }
    
    document.body.appendChild(form);
    form.submit();
    document.body.removeChild(form);
}

function showPrimers(idx) {
    const guide = window.allGuides[idx];
    if (!guide || !guide.primers) return;

    // Handle both old format (object) and new format (list)
    let p = guide.primers;
    if (Array.isArray(p)) {
        p = p[0]; // Show top ranked primer in popup
    }

    document.getElementById('modalPrimerLeft').textContent = p.left;
    document.getElementById('modalPrimerRight').textContent = p.right;
    document.getElementById('modalPrimerLeftTm').textContent = p.left_tm;
    document.getElementById('modalPrimerRightTm').textContent = p.right_tm;
    document.getElementById('modalPrimerProduct').textContent = p.product_size + ' bp';

    document.getElementById('primerModal').style.display = 'flex';
}

function closePrimerModal() {
    document.getElementById('primerModal').style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('primerModal');
    if (event.target === modal) {
        modal.style.display = "none";
    }
    const otModal = document.getElementById('offTargetModal');
    if (event.target === otModal) {
        otModal.style.display = "none";
    }
}

function renderPrimerTrack(svg, y, width, bpPerPx) {
    const { primers, viewStart, viewEnd, genomicStart } = browserState;
    if (!primers || primers.length === 0) return;

    // Use top 5 primers
    const primersToShow = Array.isArray(primers) ? primers.slice(0, 5) : [primers];
    const trackH = 30;
    
    // Background
    const totalH = primersToShow.length * trackH + 20;
    const bg = createSVGElement('rect', { x: 0, y: y, width: width, height: totalH, fill: '#f8fafc', stroke: '#e2e8f0', 'stroke-width': 1 });
    svg.appendChild(bg);
    
    const label = createSVGElement('text', { x: 10, y: y + 15, fill: '#475569', 'font-size': '11', 'font-weight': 'bold' });
    label.textContent = 'Validation Primers';
    svg.appendChild(label);
    
    // Render each pair
    primersToShow.forEach((p, i) => {
        const rowY = y + 25 + (i * trackH);
        
        // Coordinates: Primer3 [rel_start, len]
        // We need to map relative to sequence start (0)
        // browserState.sequence is the context.
        // browserState.genomicStart is the start of this context.
        // viewStart is relative to this context (0-based).
        
        // Primer3 coordinates are relative to the input sequence (context).
        // Left: [start, len]
        const l_start = p.left_pos[0];
        const l_len = p.left_pos[1];
        
        // Right: [start, len] (start is 5' on reverse strand)
        const r_start = p.right_pos[0];
        const r_len = p.right_pos[1];
        
        // Convert Right to 0-based forward coordinates (right-most base of binding site)
        const r_end_idx = r_start + 1;
        const r_start_idx = r_end_idx - r_len;
        
        // Render
        const l_x = (l_start - viewStart) / bpPerPx;
        const l_w = Math.max(3, l_len / bpPerPx);
        
        const r_x = (r_start_idx - viewStart) / bpPerPx;
        const r_w = Math.max(3, r_len / bpPerPx);
        
        // Draw dashed line
        if (r_x > l_x) {
             const line = createSVGElement('line', {
                x1: l_x + l_w, y1: rowY + 6,
                x2: r_x, y2: rowY + 6,
                stroke: '#cbd5e1', 'stroke-width': 1, 'stroke-dasharray': '3,3'
            });
            svg.appendChild(line);
        }
        
        // Left Primer (Blue)
        if (l_start + l_len >= viewStart && l_start <= viewEnd) {
            const rect = createSVGElement('rect', {
                x: l_x, y: rowY, width: l_w, height: 12, fill: '#3b82f6', rx: 2
            });
            svg.appendChild(rect);
            const num = createSVGElement('text', {
                x: 10, y: rowY + 10, fill: '#64748b', 'font-size': '10', 'font-weight': 'bold'
            });
            num.textContent = `#${p.rank}`;
            svg.appendChild(num);
        }
        
        // Right Primer (Pink)
        if (r_end_idx >= viewStart && r_start_idx <= viewEnd) {
            const rect = createSVGElement('rect', {
                x: r_x, y: rowY, width: r_w, height: 12, fill: '#db2777', rx: 2
            });
            svg.appendChild(rect);
        }
    });
}

function initPrimerBrowser(sequence, targetStart, targetLen, primers, guideInfo = {}) {
    console.log('Initializing Primer Browser', { sequenceLen: sequence.length, targetStart, targetLen, primers, guideInfo });

    // Safety checks
    if (!sequence || sequence.length === 0) {
        console.error('No sequence provided to primer browser');
        return;
    }

    const svg = document.getElementById('genomeBrowser');
    if (!svg) {
        console.error('genomeBrowser SVG element not found');
        return;
    }

    // Calculate padding (10% of sequence length, min 50bp)
    const padding = Math.max(50, Math.floor(sequence.length * 0.1));

    // Extract guide info with defaults
    const pamSeq = guideInfo.pam || '';
    const spacerSeq = guideInfo.spacer || '';
    const pamLen = guideInfo.pamLen || pamSeq.length || 5;
    const spacerLen = guideInfo.spacerLen || spacerSeq.length || 20;
    const guideStrand = guideInfo.strand || '+';
    const pamOrientation = guideInfo.pamOrientation || '5prime';
    const genomicStart = guideInfo.genomicStart || 0;  // Starting genomic position

    // Compute initial view that frames the guide + all primer pairs
    // so the user lands zoomed-in on the relevant region instead of
    // seeing the full sequence and having to scroll-zoom manually.
    const primerList = Array.isArray(primers) ? primers : (primers ? [primers] : []);
    let minPos = targetStart;
    let maxPos = targetStart + targetLen;
    primerList.forEach(p => {
        if (!p) return;
        if (Array.isArray(p.left_pos) && p.left_pos.length >= 1) {
            minPos = Math.min(minPos, p.left_pos[0]);
        }
        if (Array.isArray(p.right_pos) && p.right_pos.length >= 1) {
            // right_pos[0] is the 5' end on the reverse strand → rightmost base of the amplicon
            maxPos = Math.max(maxPos, p.right_pos[0] + 1);
        }
    });
    // Add ~10% breathing room on each side, clamped to sequence bounds
    const span = Math.max(50, maxPos - minPos);
    const sidePad = Math.max(30, Math.floor(span * 0.1));
    const initialViewStart = Math.max(0, minPos - sidePad);
    const initialViewEnd = Math.min(sequence.length, maxPos + sidePad);

    // Setup browser state with all required properties
    browserState = {
        sequence: sequence,
        primers: primers || [],
        geneEnd: sequence.length,
        genomicStart: genomicStart,  // Actual genomic coordinate
        targetStart: targetStart,
        targetLen: targetLen,
        // Guide info for PAM/spacer display
        pamSeq: pamSeq,
        spacerSeq: spacerSeq,
        pamLen: pamLen,
        spacerLen: spacerLen,
        guideStrand: guideStrand,
        pamOrientation: pamOrientation,
        // View state — start framed on guide + primers
        viewStart: initialViewStart,
        viewEnd: initialViewEnd,
        zoom: sequence.length / (initialViewEnd - initialViewStart),
        padding: padding,
        svg: svg,
        isDragging: false,
        dragStartX: 0,
        dragStartView: 0,
        renderPending: false,
        selectedGuide: null
    };

    // Calculate zoom constraints
    browserState.minZoom = 1; // Show full sequence
    browserState.maxZoom = Math.max(1, sequence.length / 50); // 50bp at max zoom

    // Wait for SVG to have dimensions, then render
    requestAnimationFrame(() => {
        renderPrimerView();
        setupPrimerBrowserEvents();
    });
}

/**
 * Setup event handlers specifically for primer browser
 * (simplified version without tooltip dependencies)
 */
function setupPrimerBrowserEvents() {
    const svg = browserState.svg;
    if (!svg) return;

    // Remove any existing listeners by cloning
    const newSvg = svg.cloneNode(false);
    svg.parentNode.replaceChild(newSvg, svg);
    browserState.svg = newSvg;

    // Drag to pan — start dragging on mousedown anywhere inside the SVG.
    // Previously this was gated to `e.target === svg || .bg` which blocked
    // dragging whenever the click landed on a ruler line, sequence rect,
    // primer bar, or any text label (i.e. most of the visible area).
    newSvg.addEventListener('mousedown', (e) => {
        // Left button only
        if (e.button !== 0) return;
        e.preventDefault();
        browserState.isDragging = true;
        browserState.dragStartX = e.clientX;
        browserState.dragStartView = browserState.viewStart;
        newSvg.style.cursor = 'grabbing';
    });

    // mousemove on document so dragging keeps working even when the cursor
    // leaves the SVG (otherwise fast drags would stall at the edge).
    document.addEventListener('mousemove', (e) => {
        if (browserState.isDragging) {
            const dx = e.clientX - browserState.dragStartX;
            const rect = newSvg.getBoundingClientRect();
            const svgWidth = rect.width;
            if (svgWidth === 0) return;

            const bpPerPx = (browserState.viewEnd - browserState.viewStart) / svgWidth;
            const shift = -dx * bpPerPx;

            const range = browserState.viewEnd - browserState.viewStart;
            const maxStart = browserState.sequence.length - range;

            browserState.viewStart = Math.max(0, Math.min(maxStart, browserState.dragStartView + shift));
            browserState.viewEnd = browserState.viewStart + range;

            if (!browserState.renderPending) {
                browserState.renderPending = true;
                requestAnimationFrame(() => {
                    renderPrimerView();
                    browserState.renderPending = false;
                });
            }
        }
    });

    document.addEventListener('mouseup', () => {
        if (browserState.isDragging) {
            browserState.isDragging = false;
            if (browserState.svg) browserState.svg.style.cursor = 'grab';
        }
    });

    // (mouseleave intentionally does NOT end the drag — the document-level
    // mouseup handler above does that, so users can drag past the SVG edge
    // without the pan cutting out.)

    // Set initial cursor
    newSvg.style.cursor = 'grab';

    // Mouse wheel zoom
    newSvg.addEventListener('wheel', (e) => {
        e.preventDefault();

        if (!browserState.sequence) return;

        const rect = newSvg.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const svgWidth = rect.width;
        if (svgWidth === 0) return;

        // Calculate mouse position in base pairs
        const currentRange = browserState.viewEnd - browserState.viewStart;
        const bpPerPx = currentRange / svgWidth;
        const mouseBP = browserState.viewStart + (mouseX * bpPerPx);

        // Zoom factor
        const zoomFactor = e.deltaY > 0 ? 1.15 : 0.87; // Zoom out : Zoom in
        let newRange = currentRange * zoomFactor;

        // Clamp range
        const minRange = 50; // Minimum 50bp view
        const maxRange = browserState.sequence.length;
        newRange = Math.max(minRange, Math.min(maxRange, newRange));

        // Keep mouse position stable
        const mouseRatio = mouseX / svgWidth;
        let newViewStart = mouseBP - (newRange * mouseRatio);

        // Clamp to sequence bounds
        newViewStart = Math.max(0, Math.min(browserState.sequence.length - newRange, newViewStart));
        const newViewEnd = newViewStart + newRange;

        browserState.viewStart = newViewStart;
        browserState.viewEnd = newViewEnd;
        browserState.zoom = browserState.sequence.length / newRange;

        if (!browserState.renderPending) {
            browserState.renderPending = true;
            requestAnimationFrame(() => {
                renderPrimerView();
                browserState.renderPending = false;
            });
        }
    });

    // Initial render
    renderPrimerView();
}

function renderPrimerView() {
    const svg = browserState.svg;
    if (!svg) {
        console.error('SVG element not found in browserState');
        return;
    }

    const { sequence, primers, targetStart, targetLen, viewStart, viewEnd } = browserState;

    // Debug logging
    console.log('renderPrimerView - Coordinates:', {
        sequenceLength: sequence?.length,
        targetStart,
        targetLen,
        pamLen: browserState.pamLen,
        spacerLen: browserState.spacerLen,
        pamSeq: browserState.pamSeq,
        spacerSeq: browserState.spacerSeq,
        guideStrand: browserState.guideStrand,
        viewStart,
        viewEnd,
        primers: primers?.map(p => ({
            left_pos: p.left_pos,
            right_pos: p.right_pos,
            product_size: p.product_size
        }))
    });

    // Safety checks
    if (!sequence || sequence.length === 0) {
        console.error('No sequence in browserState');
        return;
    }

    // Clear SVG
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    const svgRect = svg.getBoundingClientRect();
    const width = svgRect.width;
    const height = 350;

    // Safety check for zero width
    if (width === 0) {
        console.warn('SVG has zero width, deferring render');
        requestAnimationFrame(() => renderPrimerView());
        return;
    }

    // Core calculation - this is the key to proper scaling
    const viewRange = viewEnd - viewStart;
    const pxPerBp = width / viewRange;  // pixels per base pair
    const viewingBP = Math.round(viewRange);

    // Helper function to convert sequence position to SVG x coordinate
    function seqToX(seqPos) {
        return (seqPos - viewStart) * pxPerBp;
    }

    // Helper function to check if a range is visible
    function isVisible(start, end) {
        return end >= viewStart && start <= viewEnd;
    }

    // === 1. WHITE BACKGROUND ===
    const bg = createSVGElement('rect', {
        x: 0, y: 0, width, height,
        fill: '#ffffff',
        class: 'bg'
    });
    svg.appendChild(bg);

    // === 2. RULER (same algorithm as main browser) ===
    const targetLines = 10;
    const rawStep = Math.max(1, viewingBP / targetLines);
    const magnitude = Math.pow(10, Math.floor(Math.log10(rawStep)));
    const normalizedStep = rawStep / magnitude;

    let step;
    if (normalizedStep < 2) step = 1 * magnitude;
    else if (normalizedStep < 5) step = 2 * magnitude;
    else step = 5 * magnitude;

    // Get genomic start position for coordinate display
    const genomicStart = browserState.genomicStart || 0;

    for (let pos = Math.floor(viewStart / step) * step; pos <= viewEnd; pos += step) {
        const x = seqToX(pos);
        if (x >= 0 && x <= width) {
            const line = createSVGElement('line', {
                x1: x, y1: 0, x2: x, y2: height,
                stroke: '#e5e7eb', 'stroke-width': 1
            });
            svg.appendChild(line);

            const label = createSVGElement('text', {
                x: x + 3, y: 12,
                fill: '#4a5568', 'font-size': '10'
            });
            // Show genomic coordinates (1-based) instead of relative positions
            const genomicPos = genomicStart + Math.round(pos);
            label.textContent = genomicPos.toLocaleString();
            svg.appendChild(label);
        }
    }

    // === 3. SEQUENCE TRACK (Y: 25-75) ===
    const seqY = 25;
    const seqH = 50;

    const seqBg = createSVGElement('rect', {
        x: 0, y: seqY, width, height: seqH,
        fill: '#f8f9fa', stroke: '#e5e7eb', 'stroke-width': 1
    });
    svg.appendChild(seqBg);

    const seqLabel = createSVGElement('text', {
        x: 10, y: seqY + 15,
        fill: '#1f2937', 'font-size': '12', 'font-weight': 'bold'
    });
    seqLabel.textContent = 'SEQUENCE';
    svg.appendChild(seqLabel);

    // Directionality indicators based on strand
    const guideStrandRaw = browserState.guideStrand || '+';
    const isReverseStrand = guideStrandRaw === '-' || guideStrandRaw === '-1' ||
                            guideStrandRaw === -1 || guideStrandRaw === 'minus' ||
                            String(guideStrandRaw).trim() === '-';
    
    const leftLabel = createSVGElement('text', { x: 10, y: seqY + 43, fill: '#64748b', 'font-size': '11', 'font-weight': '800' });
    leftLabel.textContent = isReverseStrand ? "3'" : "5'";
    svg.appendChild(leftLabel);

    const rightLabel = createSVGElement('text', { x: width - 10, y: seqY + 43, fill: '#64748b', 'font-size': '11', 'font-weight': '800', 'text-anchor': 'end' });
    rightLabel.textContent = isReverseStrand ? "5'" : "3'";
    svg.appendChild(rightLabel);

    // Show nucleotides when zoomed in enough
    const bpPerPx = viewRange / width;
    if (bpPerPx < 2) {
        const start = Math.max(0, Math.floor(viewStart));
        const end = Math.min(sequence.length, Math.ceil(viewEnd));
        const colors = { 'A': '#10b981', 'T': '#ef4444', 'C': '#3b82f6', 'G': '#f59e0b' };

        for (let i = start; i < end && i < sequence.length; i++) {
            const nuc = sequence[i].toUpperCase();
            const baseX = seqToX(i);
            const baseWidth = pxPerBp;
            const color = colors[nuc] || '#6b7280';

            if (baseWidth > 8) {
                // Show letters when very zoomed in
                const text = createSVGElement('text', {
                    x: baseX + baseWidth / 2,
                    y: seqY + 40,
                    fill: color,
                    'font-size': '14',
                    'font-weight': 'bold',
                    'font-family': 'monospace',
                    'text-anchor': 'middle'
                });
                text.textContent = nuc;
                svg.appendChild(text);
            } else {
                // Show colored bars
                const bar = createSVGElement('rect', {
                    x: baseX, y: seqY + 25,
                    width: Math.max(1, baseWidth), height: 20,
                    fill: color
                });
                svg.appendChild(bar);
            }
        }
    }

    // === 4. TARGET GUIDE TRACK (Y: 85-135) ===
    const targetY = 85;
    const targetH = 50;

    const targetBg = createSVGElement('rect', {
        x: 0, y: targetY, width, height: targetH,
        fill: '#fef2f2', stroke: '#fecaca', 'stroke-width': 1
    });
    svg.appendChild(targetBg);

    const targetLabel = createSVGElement('text', {
        x: 10, y: targetY + 15,
        fill: '#991b1b', 'font-size': '12', 'font-weight': 'bold'
    });
    targetLabel.textContent = 'TARGET GUIDE';
    svg.appendChild(targetLabel);

    // Draw target guide with PAM and Spacer separately (like results page)
    const pamLen = browserState.pamLen || 5;
    const spacerLen = browserState.spacerLen || 20;
    const pamOrientation = browserState.pamOrientation || '5prime';
    let pamSeq = browserState.pamSeq || '';
    let spacerSeq = browserState.spacerSeq || '';

    // guideStrandRaw and isReverseStrand are already declared above
    const guideStrand = isReverseStrand ? '-' : '+';

    // For reverse strand guides, the PAM+Spacer is stored in 5'->3' on reverse strand
    // But the genomic sequence shown is forward strand
    // So we need to reverse complement to match what's displayed
    let pamToShow = pamSeq;
    let spacerToShow = spacerSeq;
    if (isReverseStrand && typeof reverseComplement === 'function') {
        pamToShow = reverseComplement(pamSeq);
        spacerToShow = reverseComplement(spacerSeq);
    }

    let pamStart, pamEnd, spacerStart, spacerEnd;

    // IMPORTANT: targetStart (from guide.genomicPosition) is ALWAYS the start of the WHOLE block (PAM+Spacer)
    if (pamOrientation === '5prime') {
        if (!isReverseStrand) {
            // Forward (5' PAM): [PAM][SPACER]
            pamStart = targetStart;
            pamEnd = pamStart + pamLen;
            spacerStart = pamEnd;
            spacerEnd = spacerStart + spacerLen;
        } else {
            // Reverse (5' PAM): [SPACER_rc][PAM_rc]
            spacerStart = targetStart;
            spacerEnd = spacerStart + spacerLen;
            pamStart = spacerEnd;
            pamEnd = pamStart + pamLen;
        }
    } else {
        // 3' PAM (Cas9)
        if (!isReverseStrand) {
            // Forward (3' PAM): [SPACER][PAM]
            spacerStart = targetStart;
            spacerEnd = spacerStart + spacerLen;
            pamStart = spacerEnd;
            pamEnd = pamStart + pamLen;
        } else {
            // Reverse (3' PAM): [PAM_rc][SPACER_rc]
            pamStart = targetStart;
            pamEnd = pamStart + pamLen;
            spacerStart = pamEnd;
            spacerEnd = spacerStart + spacerLen;
        }
    }

    // Debug: Log coordinate calculation and sequence verification
    console.log('Target Guide Display:', {
        guideStrandRaw,
        isReverseStrand,
        guideStrand,
        targetStart,
        pamLen,
        spacerLen,
        pamStart,
        pamEnd,
        spacerStart,
        spacerEnd,
        pamSeq,
        spacerSeq,
        pamToShow,
        spacerToShow,
        genomicSequenceAtTarget: sequence.substring(targetStart, targetStart + pamLen + spacerLen)
    });

    const markerY = targetY + 25;
    const markerH = 18;

    // Draw Spacer first (main colored block - green for target)
    if (isVisible(spacerStart, spacerEnd)) {
        const spacerX = seqToX(spacerStart);
        const spacerW = spacerLen * pxPerBp;

        // Clip to visible area
        const clippedX = Math.max(0, spacerX);
        const clippedW = Math.max(3, Math.min(width - clippedX, spacerW - (clippedX - spacerX)));

        if (clippedW > 0) {
            const spacerRect = createSVGElement('rect', {
                x: clippedX, y: markerY, width: clippedW, height: markerH,
                fill: '#10b981', rx: 2, opacity: 0.9,
                style: 'cursor: pointer;',
                class: 'target-marker spacer-marker'
            });
            spacerRect.addEventListener('mouseenter', () => spacerRect.setAttribute('opacity', '1'));
            spacerRect.addEventListener('mouseleave', () => spacerRect.setAttribute('opacity', '0.9'));
            svg.appendChild(spacerRect);

            // Show spacer sequence if zoomed in enough
            // Use spacerToShow which is reverse complemented for reverse strand guides
            if (pxPerBp > 5 && spacerToShow) {
                for (let i = 0; i < spacerToShow.length && i < spacerLen; i++) {
                    const charX = seqToX(spacerStart + i) + pxPerBp / 2;
                    if (charX >= 0 && charX <= width) {
                        const charText = createSVGElement('text', {
                            x: charX, y: markerY + 13,
                            fill: '#ffffff', 'font-size': '9', 'font-weight': 'bold',
                            'font-family': 'monospace', 'text-anchor': 'middle'
                        });
                        charText.textContent = spacerToShow[i];
                        charText.style.pointerEvents = 'none';
                        svg.appendChild(charText);
                    }
                }
            } else if (clippedW > 50) {
                // Show "Spacer" label if wide enough
                const label = createSVGElement('text', {
                    x: clippedX + clippedW / 2, y: markerY + 13,
                    fill: '#ffffff', 'font-size': '10', 'font-weight': 'bold', 'text-anchor': 'middle'
                });
                label.textContent = 'Spacer';
                label.style.pointerEvents = 'none';
                svg.appendChild(label);
            }
        }
    }

    // Draw PAM as text only (no background box - like results page)
    if (isVisible(pamStart, pamEnd)) {
        // Show PAM sequence letters in red color
        // pamToShow is already reverse complemented for reverse strand guides
        if (pamToShow) {
            for (let i = 0; i < pamToShow.length && i < pamLen; i++) {
                const charX = seqToX(pamStart + i) + pxPerBp / 2;
                if (charX >= 0 && charX <= width) {
                    // Calculate font size based on zoom level
                    const fontSize = Math.min(14, Math.max(8, pxPerBp * 0.8));

                    const charText = createSVGElement('text', {
                        x: charX, y: markerY + 13,
                        fill: '#dc2626', 'font-size': fontSize, 'font-weight': 'bold',
                        'font-family': 'monospace', 'text-anchor': 'middle'
                    });
                    charText.textContent = pamToShow[i];
                    charText.style.pointerEvents = 'none';
                    svg.appendChild(charText);
                }
            }
        }
    }

    // === 5. PRIMERS TRACK (Y: 145-340) ===
    const primersY = 145;
    const primersH = height - primersY - 5;
    const primerRowH = 32;

    const primersBg = createSVGElement('rect', {
        x: 0, y: primersY, width, height: primersH,
        fill: '#f0fdf4', stroke: '#bbf7d0', 'stroke-width': 1
    });
    svg.appendChild(primersBg);

    const primersLabel = createSVGElement('text', {
        x: 10, y: primersY + 15,
        fill: '#166534', 'font-size': '12', 'font-weight': 'bold'
    });
    primersLabel.textContent = `PRIMERS (${primers ? primers.length : 0} pairs)`;
    svg.appendChild(primersLabel);

    if (primers && primers.length > 0) {
        primers.forEach((p, i) => {
            // Check if primer has position data
            if (!p.left_pos || !p.right_pos) {
                console.warn(`Primer ${i} missing position data`, p);
                return;
            }

            const rowY = primersY + 25 + (i * primerRowH);

            // Primer3 format:
            // left_pos = [start, length] - start is 5' end (leftmost) on forward strand
            // right_pos = [start, length] - start is 5' end on reverse strand (rightmost position)
            const leftStart = p.left_pos[0];
            const leftLen = p.left_pos[1];
            const leftEnd = leftStart + leftLen;

            // For right primer: the 5' end is at right_pos[0], extending leftward
            const right5Prime = p.right_pos[0];
            const rightLen = p.right_pos[1];
            const rightStart = right5Prime - rightLen + 1;  // leftmost position
            const rightEnd = right5Prime + 1;  // exclusive end (one past the rightmost base)

            // Rank label (always visible at left edge)
            const rankBg = createSVGElement('rect', {
                x: 2, y: rowY + 2, width: 22, height: 14,
                fill: '#d1d5db', rx: 3
            });
            svg.appendChild(rankBg);

            const rankText = createSVGElement('text', {
                x: 13, y: rowY + 13,
                fill: '#374151', 'font-size': '10', 'font-weight': 'bold', 'text-anchor': 'middle'
            });
            rankText.textContent = `#${i + 1}`;
            svg.appendChild(rankText);

            // Forward Primer (Blue)
            if (isVisible(leftStart, leftEnd)) {
                const x = seqToX(leftStart);
                const w = leftLen * pxPerBp;

                // Clip to visible area
                const clippedX = Math.max(28, x);  // Leave room for rank label
                const clippedW = Math.max(3, Math.min(width - clippedX, w - (clippedX - x)));

                if (clippedW > 0) {
                    const leftRect = createSVGElement('rect', {
                        x: clippedX, y: rowY,
                        width: clippedW, height: 16,
                        fill: '#2563eb', rx: 2, opacity: 0.9,
                        style: 'cursor: pointer;',
                        class: 'primer-marker primer-fwd'
                    });
                    leftRect.addEventListener('mouseenter', () => leftRect.setAttribute('opacity', '1'));
                    leftRect.addEventListener('mouseleave', () => leftRect.setAttribute('opacity', '0.9'));
                    svg.appendChild(leftRect);

                    // Direction arrow
                    if (clippedW > 25) {
                        const arrow = createSVGElement('text', {
                            x: clippedX + 4, y: rowY + 12,
                            fill: '#ffffff', 'font-size': '10', 'font-weight': 'bold'
                        });
                        arrow.textContent = '→';
                        svg.appendChild(arrow);
                    }
                }
            }

            // Reverse Primer (Pink/Magenta)
            if (isVisible(rightStart, rightEnd)) {
                const x = seqToX(rightStart);
                const w = rightLen * pxPerBp;

                // Clip to visible area
                const clippedX = Math.max(0, x);
                const clippedW = Math.max(3, Math.min(width - clippedX, w - (clippedX - x)));

                if (clippedW > 0) {
                    const rightRect = createSVGElement('rect', {
                        x: clippedX, y: rowY,
                        width: clippedW, height: 16,
                        fill: '#db2777', rx: 2, opacity: 0.9,
                        style: 'cursor: pointer;',
                        class: 'primer-marker primer-rev'
                    });
                    rightRect.addEventListener('mouseenter', () => rightRect.setAttribute('opacity', '1'));
                    rightRect.addEventListener('mouseleave', () => rightRect.setAttribute('opacity', '0.9'));
                    svg.appendChild(rightRect);

                    // Direction arrow
                    if (clippedW > 25) {
                        const arrow = createSVGElement('text', {
                            x: clippedX + clippedW - 14, y: rowY + 12,
                            fill: '#ffffff', 'font-size': '10', 'font-weight': 'bold'
                        });
                        arrow.textContent = '←';
                        svg.appendChild(arrow);
                    }
                }
            }

            // Connecting dashed line between primers
            const lineStartX = seqToX(leftEnd);
            const lineEndX = seqToX(rightStart);

            // Only draw if there's space between primers
            if (lineEndX > lineStartX + 10) {
                const clippedLineStart = Math.max(28, lineStartX);
                const clippedLineEnd = Math.min(width, lineEndX);

                if (clippedLineEnd > clippedLineStart) {
                    const line = createSVGElement('line', {
                        x1: clippedLineStart, y1: rowY + 8,
                        x2: clippedLineEnd, y2: rowY + 8,
                        stroke: '#9ca3af', 'stroke-width': 1, 'stroke-dasharray': '4,3'
                    });
                    svg.appendChild(line);

                    // Product size in the middle
                    const midX = (clippedLineStart + clippedLineEnd) / 2;
                    if (midX > 50 && midX < width - 40 && (clippedLineEnd - clippedLineStart) > 60) {
                        const sizeBg = createSVGElement('rect', {
                            x: midX - 22, y: rowY + 18, width: 44, height: 12,
                            fill: '#ffffff', stroke: '#d1d5db', rx: 2
                        });
                        svg.appendChild(sizeBg);

                        const sizeText = createSVGElement('text', {
                            x: midX, y: rowY + 27,
                            fill: '#059669', 'font-size': '9', 'font-weight': 'bold', 'text-anchor': 'middle'
                        });
                        sizeText.textContent = `${p.product_size || '?'} bp`;
                        svg.appendChild(sizeText);
                    }
                }
            }
        });
    } else {
        // No primers message
        const noPrimers = createSVGElement('text', {
            x: width / 2, y: primersY + 60,
            fill: '#9ca3af', 'font-size': '12', 'text-anchor': 'middle', 'font-style': 'italic'
        });
        noPrimers.textContent = 'No primer data available';
        svg.appendChild(noPrimers);
    }
}

// Override renderSVG for Off-target page context
const originalRenderSVG = renderSVG;
renderSVG = function() {
    if (document.getElementById('genomeBrowser') && !document.getElementById('guidesTableBody')) {
        renderPrimerView();
    } else {
        originalRenderSVG();
    }
};
