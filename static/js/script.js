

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
    'Solanum_lycopersicum_SL4': {
        name: 'Tomato Solanum_lycopersicum GCA_000188115',
        ensembl: 'solanum_lycopersicum_gca000188115v5cm',
        api: ENSEMBL_API_MAIN,
        file: 'Solanum_lycopersicum_SL4.2bit',
        chr_prefix: ''
    },
    'Solanum_tuberosum_SolTub_3': {
        name: 'Potato Solanum_tuberosum GCA_000226075',
        ensembl: 'solanum_tuberosum',
        api: ENSEMBL_API_MAIN,
        file: 'Solanum_tuberosum_SolTub_3.2bit',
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
        // Ensembl Fungi dropped MG8 (strain 70-15) and now serves BR32, a
        // wheat-blast isolate on a different assembly — its coordinates would
        // be silently wrong against our MG8 2bit. Genes come from the local
        // CSV only; see local_only in getGeneInfo().
        ensembl: null,
        api: ENSEMBL_API_MAIN,
        local_only: true,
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

// Common and scientific name per genome, for the results header. Kept
// separate from GENOME_CONFIG.name, which is a single display string
// ('Human Homo_sapiens GCA_000001405') whose shape varies per entry.
// Source: data/GENOME_METADATA.csv, joined on the .2bit filename.
const GENOME_SPECIES = {
    'Homo_sapiens_GRCh38':                              ['Human', 'Homo sapiens'],
    'Mus_musculus_GRCm39':                              ['Mouse', 'Mus musculus'],
    'Danio_rerio_GRCz11':                               ['Zebrafish', 'Danio rerio'],
    'Rat_rn6':                                          ['Rat', 'Rattus norvegicus'],
    'Bos_taurus_bosTau9':                               ['Cow', 'Bos taurus'],
    'Sus_scrofa_susScr3':                               ['Pig', 'Sus scrofa'],
    'Drosophila_melanogaster_BDGP6':                    ['Fruit Fly', 'Drosophila melanogaster'],
    'Caenorhabditis_elegans_ce11':                      ['Roundworm', 'Caenorhabditis elegans'],
    'Arabidopsis_thaliana_TAIR10':                      ['Thale Cress', 'Arabidopsis thaliana'],
    'Oryza_sativa_japonica_IRGSP-1':                    ['Rice', 'Oryza sativa Japonica'],
    'Oryza_sativa_indica_ASM465v1':                     ['Rice Indica', 'Oryza sativa Indica'],
    'Zea_mays_Zm-B73-REFERENCE-NAM-5':                  ['Corn/Maize', 'Zea mays'],
    'Triticum_aestivum_IWGSC':                          ['Bread Wheat', 'Triticum aestivum'],
    'Sorghum_bicolor_Sorghum_bicolor_NCBIv3':           ['Sorghum', 'Sorghum bicolor'],
    'Hordeum_vulgare_MorexV3_pseudomolecules_assembly': ['Barley', 'Hordeum vulgare'],
    'Solanum_lycopersicum_SL4':                         ['Tomato', 'Solanum lycopersicum'],
    'Solanum_tuberosum_SolTub_3':                       ['Potato', 'Solanum tuberosum'],
    'Brassica_rapa_Brapa_1':                            ['Field Mustard', 'Brassica rapa'],
    'Vigna_radiata_Vradiata_ver6':                      ['Mung Bean', 'Vigna radiata'],
    'Setaria_viridis_Setaria_viridis_v2':               ['Green Foxtail', 'Setaria viridis'],
    'Musa_acuminata_Musa_acuminata_v2':                 ['Banana', 'Musa acuminata'],
    'Manihot_esculenta_M':                              ['Cassava', 'Manihot esculenta'],
    'Saccharomyces_cerevisiae_R64-1-1':                 ['Baker\'s Yeast', 'Saccharomyces cerevisiae'],
    'Schizosaccharomyces_pombe':                        ['Fission Yeast', 'Schizosaccharomyces pombe'],
    'Magnaporthe_oryzae_MG8':                           ['Rice Blast', 'Pyricularia oryzae'],
    'Aspergillus_nidulans':                             ['A. nidulans', 'Aspergillus nidulans'],
    'Candida_albicans':                                 ['Candida', 'Candida albicans'],
    'Neurospora_crassa':                                ['Red Bread Mold', 'Neurospora crassa'],
    'Fusarium_graminearum':                             ['Wheat Scab Fungus', 'Fusarium graminearum'],
    'Botrytis_cinerea':                                 ['Gray Mold', 'Botrytis cinerea'],
    'Phytophthora_infestans_ASM14294v1':                ['Potato Late Blight', 'Phytophthora infestans'],
    'Escherichia_coli_K12_ASM584v2':                    ['E. coli', 'Escherichia coli K12 MG1655'],
    'Bacillus_subtilis_168':                            ['Bacillus', 'Bacillus subtilis 168'],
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
    'Danio_rerio_GRCz11': { examples: ['tp53', 'egfra', 'myca', 'brca2'], placeholder: 'e.g., tp53, egfra, brca2' },
    'Drosophila_melanogaster_BDGP6': { examples: ['p53', 'brca2', 'Egfr', 'Myc'], placeholder: 'e.g., p53, Egfr, Myc' },
    'Arabidopsis_thaliana_TAIR10': { examples: ['FLC', 'CO', 'FT', 'AG', 'AT1G01010'], placeholder: 'e.g., FLC, CO, FT, AT1G01010' },
    'Oryza_sativa_japonica_IRGSP-1': { examples: ['Hd3a', 'GW2', 'Ghd7', 'GS3'], placeholder: 'e.g., Hd3a, GW2, Ghd7' },
    'Oryza_sativa_indica_ASM465v1': { examples: ['Ghd7', 'BADH2', 'ACT1'], placeholder: 'e.g., Ghd7, BADH2, ACT1' },
    'Zea_mays_Zm-B73-REFERENCE-NAM-5': { examples: ['RA1', 'TGA1'], placeholder: 'e.g., RA1, TGA1' },
    'Triticum_aestivum_IWGSC': { examples: ['VRN-A1', 'Rht-B1', 'Q', 'Lr34'], placeholder: 'e.g., VRN-A1, Rht-B1, Lr34' },
    'Sorghum_bicolor_Sorghum_bicolor_NCBIv3': { examples: ['PRR37', 'SORBI_3007G163800', 'SORBI_3001G112600'], placeholder: 'e.g., PRR37, SORBI_3007G163800' },
    'Hordeum_vulgare_MorexV3_pseudomolecules_assembly': { examples: ['Mlo', 'Nud', 'Int-C'], placeholder: 'e.g., Mlo, Nud, Int-C' },
    'Solanum_lycopersicum_SL4': { examples: ['SP', 'PSY1', 'SP5G', '2-CP1'], placeholder: 'e.g., SP, PSY1, SP5G' },
    'Solanum_tuberosum_SolTub_3': { examples: ['StSP6A', 'GBSS', 'PPO'], placeholder: 'e.g., StSP6A, GBSS, PPO' },
    'Brassica_rapa_Brapa_1': { examples: ['FLC', 'SOC1'], placeholder: 'e.g., FLC, SOC1' },
    'Vigna_radiata_Vradiata_ver6': { examples: ['Vradi03g00210', 'Vradi0246s00140'], placeholder: 'e.g., Vradi03g00210' },
    'Setaria_viridis_Setaria_viridis_v2': { examples: ['SEVIR_9G114100v2', 'SEVIR_9G520400v2'], placeholder: 'e.g., SEVIR_9G114100v2' },
    'Musa_acuminata_Musa_acuminata_v2': { examples: ['MLO', 'Ma08_g16510'], placeholder: 'e.g., MLO, Ma08_g16510' },
    'Manihot_esculenta_M': { examples: ['APX1'], placeholder: 'e.g., APX1' },
    'Saccharomyces_cerevisiae_R64-1-1': { examples: ['GAL4', 'HIS3', 'URA3', 'LEU2', 'TRP1'], placeholder: 'e.g., GAL4, HIS3, URA3' },
    'Magnaporthe_oryzae_MG8': { examples: ['MPG1', 'ATG8', 'CUT1', 'ICL1'], placeholder: 'e.g., MPG1, ATG8, CUT1, MGG_10315' },
    'Phytophthora_infestans_ASM14294v1': { examples: ['Avr3a', 'ACTA', 'BTUB'], placeholder: 'e.g., Avr3a, ACTA, BTUB' },
    'Escherichia_coli_K12_ASM584v2': { examples: ['lacZ', 'recA', 'dnaA', 'rpoB'], placeholder: 'e.g., lacZ, recA, dnaA' },
    // Every symbol below was checked to resolve for its own Ensembl species and
    // to sit at the same coordinates as our gene CSV. Keep in sync with
    // EXAMPLE_GENES in genes.html.
    'Rat_rn6': { examples: ['Tp53', 'Brca1', 'Egfr', 'Ins1'], placeholder: 'e.g., Tp53, Brca1, Egfr' },
    'Bos_taurus_bosTau9': { examples: ['CSN2', 'DGAT1', 'MSTN', 'PRNP'], placeholder: 'e.g., CSN2, DGAT1, MSTN' },
    'Sus_scrofa_susScr3': { examples: ['MSTN', 'RYR1', 'CD163', 'TP53'], placeholder: 'e.g., MSTN, RYR1, CD163' },
    'Caenorhabditis_elegans_ce11': { examples: ['unc-22', 'dpy-10', 'unc-119', 'myo-2'], placeholder: 'e.g., unc-22, dpy-10, unc-119' },
    'Schizosaccharomyces_pombe': { examples: ['cdc2', 'cdc25', 'wee1', 'ade6'], placeholder: 'e.g., cdc2, cdc25, wee1' },
    'Aspergillus_nidulans': { examples: ['brlA', 'abaA', 'wetA', 'veA'], placeholder: 'e.g., brlA, abaA, wetA' },
    'Candida_albicans': { examples: ['HWP1', 'ECE1', 'EFG1', 'ERG11'], placeholder: 'e.g., HWP1, ECE1, ERG11' },
    'Neurospora_crassa': { examples: ['frq', 'al-1', 'wc-1', 'mus-51'], placeholder: 'e.g., frq, al-1, wc-1' },
    'Fusarium_graminearum': { examples: ['TRI5', 'TRI6', 'TRI101', 'FGL1'], placeholder: 'e.g., TRI5, TRI6, FGL1' },
    'Botrytis_cinerea': { examples: ['bos1', 'bmp1', 'bcatrB', 'bcpg1'], placeholder: 'e.g., bos1, bmp1, bcatrB' },
    'Bacillus_subtilis_168': { examples: ['spo0A', 'comK', 'recA', 'amyE'], placeholder: 'e.g., spo0A, comK, recA' }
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
        const detailRes = await fetch(`${apiBase}/lookup/id?species=${species}`, {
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

    // Rows are addressed by index, not by their symbol: 27 Arabidopsis
    // symbols contain an apostrophe (ATB' ALPHA, RBP47C'), which used to
    // break out of the onclick string and make those rows unclickable.
    window._autocompleteResults = results;
    dropdown.innerHTML = results.map((gene, i) => {
        // When the hit came from an alias, lead with what was typed: someone
        // searching "CKX2" needs to see why a gene stored as "Gn1a" came back.
        const heading = gene.matchedAlias
            ? `${escapeHtml(gene.matchedAlias)}<span class="gene-alias-sep">/</span>${escapeHtml(gene.symbol)}`
            : escapeHtml(gene.symbol);
        // The other names, so the gene is recognisable whichever one you know.
        // Only three fit on the line, so put the names a reader recognises
        // first and let the accession-style ones (LOC4327333, OsJ_00744,
        // B1046G12.8) fall to the "+N more" tail.
        const accessionish = s => /^(loc\d|os[a-z]_\d)/i.test(s) || /\d\./.test(s) ? 1 : 0;
        const others = (gene.synonyms || [])
            .filter(s => s !== gene.matchedAlias)
            .sort((a, b) => accessionish(a) - accessionish(b));
        const shown = others.slice(0, 3).map(escapeHtml).join(', ');
        const more = others.length > 3 ? ` +${others.length - 3} more` : '';
        return `
        <div class="autocomplete-item" onclick="selectAutocompleteGene(${i})">
            <span class="gene-symbol">${heading}</span>
            <span class="gene-id">${escapeHtml(gene.id)}</span>
            ${gene.description ? `<span class="gene-desc">${escapeHtml(gene.description.substring(0, 60))}${gene.description.length > 60 ? '...' : ''}</span>` : ''}
            ${others.length ? `<span class="gene-syn">also: ${shown}${more}</span>` : ''}
        </div>
    `;
    }).join('');

    dropdown.style.display = 'block';
}

// Select gene from autocomplete. Takes the row index (see
// showAutocompleteDropdown) but still accepts a bare symbol, so a cached old
// page calling it the previous way keeps working.
function selectAutocompleteGene(indexOrSymbol) {
    let symbol = indexOrSymbol;
    if (typeof indexOrSymbol === 'number') {
        const gene = (window._autocompleteResults || [])[indexOrSymbol];
        if (!gene) return;
        // Fill in the stored symbol, never the alias that was typed: that is
        // the name Ensembl and the local CSV both resolve.
        symbol = gene.symbol;
    }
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
// Guide (spacer) length in nt. TnpB's native oRNA carries a 16-nt guide, while
// the engineered ISDra2 system TEEP was benchmarked on uses 20, so the length
// is selectable and 20 stays the default.
const DEFAULT_SPACER_LEN = 20;
// A guide whose scoring 20-mer could not be read (a chromosome edge, or Ns)
// has no score at all. It must never print as 0, which reads as "predicted
// inactive" rather than "not predicted".
const NO_SCORE = '-';                          // shown when a guide has no score

/**
 * The SVG's width in its OWN layout coordinates.
 *
 * The page is scaled with CSS `zoom` (--ui-scale in style.css), and `zoom`
 * scales what getBoundingClientRect reports while the SVG still draws in
 * unscaled layout units. Using the reported width directly makes the drawing
 * narrower than its box, and because the genome browser sets
 * preserveAspectRatio="xMinYMin meet" the result is a left-aligned drawing with
 * a blank band down the right-hand side. Dividing by the scale restores the
 * invariant the renderer depends on: the box equals the viewBox.
 *
 * Falls back to the raw width wherever getComputedStyle is unavailable (the
 * node test harness) or the variable is unset.
 */
function uiScale() {
    try {
        const v = parseFloat(getComputedStyle(document.documentElement)
                             .getPropertyValue('--ui-scale'));
        if (v > 0) return v;
    } catch (err) { /* no computed style available */ }
    return 1;
}

function svgLayoutWidth(el) {
    return el.getBoundingClientRect().width / uiScale();
}
function fmtScore(v, places = 1) {
    return (v === null || v === undefined || Number.isNaN(parseFloat(v)))
        ? NO_SCORE : parseFloat(v).toFixed(places);
}
let currentSpacerLen = DEFAULT_SPACER_LEN;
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

    const typed = accessionInput.value.trim();

    if (!typed) {
        statusDiv.innerHTML = '<span class="error-text">Please enter an accession number</span>';
        return;
    }

    // An accession may carry an optional coordinate range, written as
    // NC_029263.1:20379823-20385975. A colon never occurs inside an accession,
    // so splitting on the last one cannot change how a bare accession is read:
    // with no range the request below is byte for byte the one sent before.
    // The range matters because the fetch retrieves whole records, and a
    // chromosome record is far over the length limit, so without it the only
    // usable accessions are those whose entire record is the region of
    // interest. Ranges are 1-based and inclusive, as E-utilities defines them.
    let accession = typed;
    let rangeParam = '';
    const asRange = typed.match(/^(.+):\s*([\d,]+)\s*(?:-|\.\.)\s*([\d,]+)\s*$/);
    if (asRange) {
        accession = asRange[1].trim();
        const from = parseInt(asRange[2].replace(/,/g, ''), 10);
        const to = parseInt(asRange[3].replace(/,/g, ''), 10);
        if (!(from >= 1) || !(to >= from)) {
            statusDiv.innerHTML = '<span class="error-text">\u2717 Range must run from a lower to a higher position, e.g. NC_029263.1:20379823-20385975</span>';
            return;
        }
        if (to - from + 1 > MAX_SEQUENCE_LENGTH) {
            statusDiv.innerHTML = `<span class="error-text">\u2717 Range too long: ${(to - from + 1).toLocaleString()} bp (max ${MAX_SEQUENCE_LENGTH.toLocaleString()} bp)</span>`;
            return;
        }
        rangeParam = `&seq_start=${from}&seq_stop=${to}`;
    }

    // Show loading state
    fetchBtn.style.display = 'none';
    fetchLoader.style.display = 'inline-block';
    statusDiv.innerHTML = '<span class="loading-text">Fetching from NCBI...</span>';
    seqTextarea.value = '';
    updateNCBISeqStats();

    try {
        // NCBI E-utilities API - supports CORS
        const ncbiUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=nuccore&id=${encodeURIComponent(accession)}&rettype=fasta&retmode=text${rangeParam}`;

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
// Guide-track geometry. The stack is laid out from GUIDE_ROW_TOP with
// GUIDE_ROW_HEIGHT per row and a GUIDE_RECT_HEIGHT rectangle, so a track of R
// rows needs guideTrackHeight(R) px. A fixed 60 was 18 px too small for the
// four rows the stacker already used: the forward track's last row ran into
// the reverse track's background and the reverse track's last row was clipped
// off the bottom of the SVG. The height now follows the rows actually used, so
// a sparse locus is SHORTER than the old fixed value and only a dense one grows.
const GUIDE_ROW_TOP = 24;
const GUIDE_ROW_HEIGHT = 14;
const GUIDE_RECT_HEIGHT = 12;
const GUIDE_TRACK_PAD = 6;
// 8 rows covers every locus measured (BRCA1 needs 5, TP53 9 on one strand).
// Clustering has no hard ceiling - TAM sites can sit 4 bp apart - so without a
// cap a pathological locus would make the browser absurdly tall.
const GUIDE_MAX_ROWS = 8;

function guideTrackHeight(rows) {
    const r = Math.max(1, Math.min(GUIDE_MAX_ROWS, rows || 1));
    return GUIDE_ROW_TOP + (r - 1) * GUIDE_ROW_HEIGHT + GUIDE_RECT_HEIGHT + GUIDE_TRACK_PAD;
}

// Rows the stacker will use for one strand at this zoom. Shared with
// renderGuideTrack so the height reserved and the height drawn cannot diverge.
function guideRowsNeeded(strand, width, bpPerPx) {
    const { guides, viewStart, viewEnd } = browserState;
    const config = PROTEIN_CONFIG[currentProtein];
    if (!config) return 1;
    const span = config.spacerLen + config.pamLen;
    const laneEnd = [];
    // Width reserved must equal width DRAWN. The spacer and the TAM are drawn
    // as two rectangles, each floored at 3 px, so a guide zoomed out past 3 px
    // per part occupies 6 px while the old single max(3, span/bpPerPx) reserved
    // only 3 - and two guides put in the same row by the stacker still
    // overlapped on screen by about 3 px.
    const drawnW = Math.max(3, config.spacerLen / bpPerPx)
                 + Math.max(3, config.pamLen / bpPerPx);
    // Packed in genomic order. The guide list is sorted for the TABLE (by
    // predicted efficiency by default), and stacking in that order made the
    // lane count depend on the sort: PHYB needed 8 lanes unsorted and 2 in
    // genomic order, because a guide arriving to the left of the current lane
    // end cannot share its lane and the sliding prune below has already
    // discarded the occupancy it would have fitted.
    guides.filter(g => g.strand === strand)
          .slice()
          .sort((a, b) => a.position - b.position)
          .forEach(g => {
        const gEnd = g.position + span;
        if (gEnd < viewStart || g.position > viewEnd) return;
        const x = (g.position - viewStart) / bpPerPx;
        const w = drawnW;
        let lane = laneEnd.findIndex(end => x - 2 > end);
        if (lane === -1) {
            if (laneEnd.length >= GUIDE_MAX_ROWS) return;   // folded into the last row
            lane = laneEnd.length;
        }
        laneEnd[lane] = x + w;
    });
    return Math.max(1, laneEnd.length);
}
// A packed gene track needs one 26 px row per lane plus room for its heading.
// Four lanes is the most that still leaves space for both guide tracks inside
// the 380 px SVG; beyond that the extra genes are summarised by "+N more".
const GENE_ROW_HEIGHT = 30;
const GENE_TRACK_MAX_ROWS = 4;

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
    // Which renderer owns this state. The results page and the primer page
    // share this one object but draw with different functions, so anything
    // that re-renders from the outside (the window resize listener) has to
    // dispatch on this instead of assuming the results page.
    mode: 'results',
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

// Job results and the ?jobId= URL parameter are inserted with innerHTML, and
// anyone can submit a job or craft a link, so escape them first. Real values
// (DNA, IDs, numbers, +/-) contain none of these characters and render
// exactly as before.
function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, c => (
        { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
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
    const lenEl = document.getElementById('spacerLenSelect');
    const spacerLength = lenEl ? parseInt(lenEl.value, 10) : DEFAULT_SPACER_LEN;

    // Determine mode and collect parameters
    let params = {
        genome: genome,
        protein: protein,
        spacerLength: (spacerLength >= 16 && spacerLength <= 25) ? spacerLength : DEFAULT_SPACER_LEN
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
            await waitForFetchSlot(jobId);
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
        currentSpacerLen = params.spacerLength || DEFAULT_SPACER_LEN;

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

        // The sequence could not be placed in the genome, or sits at two real
        // loci. Ask the user before doing anything else: no analysis is
        // started and no guides are reported until they choose.
        if (results && results.__locateGate) {
            showLocateGate(jobId, params, results.__locateGate);
            return;
        }

        await submitResultsForAnalysis(jobId, params, results);

    } catch (error) {
        console.error('Job execution failed:', error);
        showJobError(jobId, `Execution failed: ${error.message}`);
    } finally {
        releaseFetchSlot(jobId);
    }
}

// ============================================================
// FETCH QUEUE (Client side)
// Only one job at a time may fetch gene data (Ensembl etc.). The page asks
// the server for the fetch slot and keeps it alive with heartbeats; other
// jobs wait here and show their queue position.
// ============================================================
const FETCH_SLOT_POLL_MS = 3000;
const FETCH_SLOT_HEARTBEAT_MS = 5000;
let _fetchSlotHeartbeat = null;

async function requestFetchSlot(jobId) {
    const response = await fetch(`${API_BASE_URL}/api/job/${jobId}/fetch_slot`, { method: 'POST' });
    if (!response.ok) throw new Error(`Fetch slot request failed (${response.status})`);
    return response.json();
}

async function waitForFetchSlot(jobId) {
    // Leave the queue right away if the user closes / leaves the page
    window.addEventListener('pagehide', () => releaseFetchSlot(jobId), { once: true });

    const stepMsg = document.getElementById('currentStepMessage');

    let slot;
    while (true) {
        try {
            slot = await requestFetchSlot(jobId);
        } catch (e) {
            console.warn(e);
            await new Promise(r => setTimeout(r, FETCH_SLOT_POLL_MS));
            continue;
        }
        if (slot.granted) break;

        showQueuePosition(slot.position);
        if (stepMsg) stepMsg.textContent = 'Waiting in queue — your job will start automatically.';
        await new Promise(r => setTimeout(r, FETCH_SLOT_POLL_MS));
    }

    // Fetching gene data still counts as waiting: the job shows "Running"
    // only once its analysis really starts (see pollJobStatus)
    showQueuePosition(slot.position);
    if (stepMsg) stepMsg.textContent = 'Fetching gene data...';

    _fetchSlotHeartbeat = setInterval(() => {
        requestFetchSlot(jobId)
            .then(s => { if (_fetchSlotHeartbeat && s.position) showQueuePosition(s.position); })
            .catch(() => {});
    }, FETCH_SLOT_HEARTBEAT_MS);
}

function showQueuePosition(position) {
    const statusBadge = document.getElementById('jobStatusBadge');
    if (!statusBadge) return;
    statusBadge.textContent = position ? `Queued at #${position}` : 'Queued';
    statusBadge.style.background = '#fef3c7';
    statusBadge.style.color = '#92400e';
    statusBadge.style.visibility = 'visible';
}

function releaseFetchSlot(jobId) {
    if (_fetchSlotHeartbeat) {
        clearInterval(_fetchSlotHeartbeat);
        _fetchSlotHeartbeat = null;
    }
    fetch(`${API_BASE_URL}/api/job/${jobId}/fetch_slot/release`, { method: 'POST', keepalive: true }).catch(() => {});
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
        <div class="job-dashboard" style="max-width: min(1100px, calc(100vw - 2rem)); margin: 1.5rem auto; font-family: 'Inter', sans-serif;">
            <div class="dashboard-card" style="background: white; border-radius: 20px; padding: 1.5rem; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px rgba(0,0,0,0.02); text-align: center;">
                <h1 style="font-size: 1.4rem; font-weight: 800; color: #23466B; margin-bottom: 0.35rem;">Analysis Dashboard</h1>
                <p style="color: #64748b; font-size: 0.9rem; margin-bottom: 1rem;">Your guide RNA design request is being processed.</p>
                
                <div style="display: flex; justify-content: center; gap: 3rem; margin-bottom: 1.25rem; border-top: 1px solid #f1f5f9; border-bottom: 1px solid #f1f5f9; padding: 0.85rem 0;">
                    <div style="text-align: left;">
                        <span style="font-size: 0.7rem; font-weight: 800; text-transform: uppercase; color: #94a3b8; display: block; margin-bottom: 0.25rem;">Job ID</span>
                        <code style="font-family: 'JetBrains Mono', monospace; font-size: 1.1rem; color: #1e3a5f; font-weight: 700;">${jobId}</code>
                    </div>
                    <div style="text-align: left;">
                        <span style="font-size: 0.7rem; font-weight: 800; text-transform: uppercase; color: #94a3b8; display: block; margin-bottom: 0.25rem;">Status</span>
                        <span id="jobStatusBadge" style="background: #f1f5f9; color: #475569; padding: 0.25rem 0.75rem; border-radius: 6px; font-size: 0.85rem; font-weight: 700; text-transform: uppercase; visibility: hidden;"></span>
                    </div>
                </div>

                <div class="progress-section" style="margin-bottom: 1.25rem;">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                        <span style="font-size: 0.9rem; font-weight: 700; color: #1e293b;" id="progressLabel">Processing...</span>
                        <span style="font-size: 0.9rem; font-weight: 700; color: #1e3a5f;" id="progressPercent">0%</span>
                    </div>
                    <div class="progress-container" style="height: 10px; background: #f1f5f9; border-radius: 10px; overflow: hidden; margin-bottom: 0.6rem;">
                        <div id="jobProgressBar" style="width: 0%; height: 100%; background: linear-gradient(90deg, #1e3a5f, #3b82f6); transition: width 0.5s ease;"></div>
                    </div>
                    <div id="currentStepMessage" style="font-size: 0.85rem; color: #64748b; font-weight: 500;">Waiting for server...</div>
                </div>

                <div style="display: flex; justify-content: center; gap: 1rem; margin-top: 1.25rem;">
                    <button onclick="copyJobUrl(event)" style="background: white; border: 1px solid #e2e8f0; padding: 0.5rem 1.1rem; border-radius: 10px; font-weight: 700; font-size: 0.85rem; color: #475569; cursor: pointer; transition: all 0.2s;">Copy Status Link</button>
                    <button onclick="location.reload()" style="background: #23466B; border: none; padding: 0.5rem 1.1rem; border-radius: 10px; font-weight: 700; font-size: 0.85rem; color: white; cursor: pointer; transition: all 0.2s;">Refresh Status</button>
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

        if (status.progress) {
            if (progressBar) progressBar.style.width = `${status.progress.percent}%`;
            if (progressPercent) progressPercent.textContent = `${status.progress.percent}%`;
            if (currentStepMessage) {
                currentStepMessage.textContent = status.progress.message || 'Processing...';
            }
        }

        if (statusBadge) {
            statusBadge.textContent = status.status;
            statusBadge.style.visibility = 'visible';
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
            showQueuePosition(status.queuePosition || 1);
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

    // Guide length, restored the same way. Taken from a guide's own spacer
    // rather than the stored parameters, because older jobs have no
    // spacerLength and some results carry no parameters block at all - the
    // spacer length is always the truth about what was designed. Without this
    // the selector read 20 while a 16-nt job was on screen, and re-submitting
    // from that page would silently change length.
    const firstSpacer = (results.guides && results.guides[0] && results.guides[0].spacer) || '';
    const jobSpacerLen = firstSpacer.length
                         || (results.parameters ? results.parameters.spacerLength : 0);
    if (jobSpacerLen >= 16 && jobSpacerLen <= 25) {
        currentSpacerLen = jobSpacerLen;
        console.log(`Restored guide length from job: ${currentSpacerLen}`);
        const l1 = document.getElementById('spacerLenSelect');
        if (l1) l1.value = String(currentSpacerLen);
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

    // Display-only gene tracks: neighbouring genes for a gene-ID search, and
    // the per-gene rows of a located submitted sequence. Carried separately
    // from the five positional arguments displayResults() takes.
    window.__extraGeneTracks = {
        otherExons: results.otherExons || [],
        otherCDS: results.otherCDS || [],
        genes: (results.browserState && results.browserState.genes) || null
    };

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
            <p class="job-id-display">Job ID: <code>${escapeHtml(jobId)}</code></p>

            <p class="error-message" style="background: #fef2f2; padding: 1rem; border-radius: 6px; margin: 1rem 0;">
                ${escapeHtml(errorMsg)}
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


// ============================================================ 
// SEARCH/DESIGN LOGIC
// ============================================================ 


// Search gene
async function searchGene() {
    // **NEW: Job-based system - submit job instead of direct processing**
    await submitJob();
}

// OLD searchGene function (kept for reference, not used)

// Ensembl REST is intermittently unavailable (500/503) for minutes at a time.
// Retry transient failures with backoff (~1 min total) instead of failing the
// job on the first bad response. 4xx (e.g. unknown gene) is returned as-is.
const ENSEMBL_RETRY_DELAYS_MS = [2000, 4000, 8000, 15000, 30000];
const ENSEMBL_UNAVAILABLE_MSG = 'Ensembl (the gene database) is temporarily unavailable. Please try again in a few minutes.';

async function ensemblFetch(url, options) {
    for (let attempt = 0; ; attempt++) {
        let response = null;
        try {
            response = await fetch(url, options);
            if (response.status !== 429 && response.status < 500) return response;
        } catch (e) {
            console.warn('Ensembl network error:', e);
        }

        if (attempt >= ENSEMBL_RETRY_DELAYS_MS.length) {
            const err = new Error(ENSEMBL_UNAVAILABLE_MSG);
            err.ensemblUnavailable = true;
            throw err;
        }

        let delay = ENSEMBL_RETRY_DELAYS_MS[attempt];
        const retryAfter = response ? parseFloat(response.headers.get('Retry-After')) : NaN;
        if (retryAfter > 0) delay = Math.max(delay, retryAfter * 1000);
        console.warn(`Ensembl request failed (${response ? response.status : 'network error'}), retry ${attempt + 1}/${ENSEMBL_RETRY_DELAYS_MS.length} in ${delay / 1000}s: ${url}`);
        const stepMsg = document.getElementById('currentStepMessage');
        if (stepMsg) stepMsg.textContent = `Ensembl is responding slowly, retrying (${attempt + 1}/${ENSEMBL_RETRY_DELAYS_MS.length})...`;
        await new Promise(r => setTimeout(r, delay));
    }
}

async function getGeneInfo(symbol) {
    const genomeConfig = GENOME_CONFIG[currentGenome];
    const species = genomeConfig.ensembl;
    const apiBase = genomeConfig.api || ENSEMBL_API;
    // No Ensembl species for this assembly — the local CSV is authoritative.
    if (genomeConfig.local_only) return await getGeneInfoLocal(symbol);
    let response = await ensemblFetch(`${apiBase}/lookup/symbol/${species}/${symbol}?content-type=application/json`);
    if (!response.ok) {
        // Not a gene name — try it as a stable ID (most tomato genes only have one)
        const geneId = await resolveGeneId(symbol);
        response = await ensemblFetch(`${apiBase}/lookup/id/${encodeURIComponent(geneId)}?species=${GENOME_CONFIG[currentGenome].ensembl};content-type=application/json`);
    }
    if (!response.ok) throw new Error(`Gene "${symbol}" not found in ${GENOME_CONFIG[currentGenome].name}`);
    const data = await response.json();
    return {
        id: data.id,
        symbol: data.display_name || data.id,
        description: data.description,
        chromosome: data.seq_region_name,
        start: data.start,
        end: data.end,
        strand: data.strand
    };
}

// Read a genomic region from our own .2bit instead of Ensembl. Returns the
// fetch Response, so callers use .ok / .json().seq exactly as before.
function fetchLocalSequence(chrom, start, end) {
    const q = new URLSearchParams({
        genome: currentGenome, chrom: chrom, start: start, end: end
    });
    return fetch(`${API_BASE_URL}/api/sequence?${q}`);
}

// Look a gene up in the local CSV alone, for assemblies Ensembl no longer
// serves. Returns the same shape as getGeneInfo(), with strand as Ensembl's
// 1 / -1 so every downstream caller is unchanged.
async function getGeneInfoLocal(symbol) {
    const genes = await loadLocalGenes(currentGenome);
    const name = GENOME_CONFIG[currentGenome].name;
    if (!genes) throw new Error(`No local gene list for ${name}`);
    const bare = s => String(s).toLowerCase().replace(/^gene-/, '');
    const q = bare(symbol);
    const qn = normGeneKey(symbol);
    const hit = genes.find(g => bare(g.symbol) === q || bare(g.id) === q)
        || genes.find(g => bare(g.id).replace(/\.\d+$/, '') === q.replace(/\.\d+$/, ''))
        || genes.find(g => (g.synonyms || []).some(s => normGeneKey(s) === qn));
    if (!hit) throw new Error(`Gene "${symbol}" not found in ${name}`);
    return {
        id: hit.id,
        symbol: hit.symbol || hit.id,
        description: hit.description,
        chromosome: hit.chromosome,
        start: hit.start,
        end: hit.end,
        strand: hit.strand === '-' ? -1 : 1
    };
}

// Map a typed ID to the exact Ensembl stable ID using the local gene list,
// which also accepts IDs without their version or 'gene-' prefix
// (e.g. Solyc06g074350 → gene-Solyc06g074350.3).
async function resolveGeneId(query) {
    const genes = await loadLocalGenes(currentGenome);
    if (!genes) return query;
    const bare = s => s.toLowerCase().replace(/^gene-/, '');
    const unversioned = s => bare(s).replace(/\.\d+$/, '');
    const q = bare(query);
    const qn = normGeneKey(query);
    const qBare = stripSpeciesTag(qn);
    const hit = genes.find(g => g.id && (bare(g.id) === q || bare(g.symbol) === q))
        || genes.find(g => g.id && unversioned(g.id) === unversioned(q))
        // An alias the community uses: rice OsCKX2 is stored as `Gn1a`, so
        // "CKX2" and "OsCKX2" only reach the gene through its synonyms.
        || genes.find(g => g.id && (g.synonyms || []).some(s => normGeneKey(s) === qn))
        // Last resort, matching the dropdown's own final tier: the same gene
        // named with or without its species tag (`OsITPK1` vs `ITPK1`).
        || (qBare.length >= 3 && genes.find(g => g.id && (
            stripSpeciesTag(normGeneKey(g.symbol)) === qBare ||
            (g.synonyms || []).some(s => stripSpeciesTag(normGeneKey(s)) === qBare))));
    return hit ? hit.id : query;
}

async function getTranscriptInfo(transcriptId) {
    const apiBase = GENOME_CONFIG[currentGenome].api || ENSEMBL_API;
    const response = await ensemblFetch(`${apiBase}/lookup/id/${transcriptId}?species=${GENOME_CONFIG[currentGenome].ensembl};content-type=application/json`);
    if (!response.ok) throw new Error('Failed to fetch transcript info');
    const data = await response.json();
    return {
        start: data.start,
        end: data.end,
        strand: data.strand
    };
}


/**
 * Annotation for a genomic REGION rather than for a named gene.
 *
 * Gene mode can ask /overlap/id/<geneId> because the user picked the gene. A
 * pasted sequence has no gene ID - that is the whole problem - but once it has
 * been located it has coordinates, so we ask by position instead. The same
 * endpoint also returns `gene` features, whose spans are what distinguish a
 * real intron (inside a gene, outside its exons) from intergenic DNA. Deciding
 * on exons alone collapses those two, which is why unannotated windows used to
 * read "Intron".
 *
 * Returns genomic (1-based) coordinates and an `annotated` flag. `annotated`
 * false means the lookup could not be done at all - the caller must then claim
 * nothing about the region rather than report it as intergenic.
 */
/**
 * Drop features that do not overlap the window and clamp those that straddle
 * its edge.
 *
 * Ensembl's /overlap/region returns a feature set for every OVERLAPPING
 * TRANSCRIPT, not only the parts inside the window: a job over a 1,658 bp
 * window came back with CDS blocks thousands of bases past its end. Those can
 * never be drawn, and anything crossing the edge must stop at the edge rather
 * than be painted past where the submitted sequence ends.
 */
function clipFeaturesToWindow(features, windowLength) {
    return (features || []).reduce((out, f) => {
        if (f.end < 0 || f.start > windowLength - 1) return out;   // wholly outside
        const start = Math.max(0, f.start);
        const end = Math.min(windowLength - 1, f.end);
        if (end < start) return out;
        out.push({ ...f, start, end,
                   clippedStart: start !== f.start, clippedEnd: end !== f.end });
        return out;
    }, []);
}


async function getRegionAnnotation(chrom, start, end) {
    const cfg = GENOME_CONFIG[currentGenome] || {};
    const species = cfg.ensembl;
    const empty = { genes: [], exons: [], cds: [], annotated: false };
    if (!species || cfg.local_only) return empty;   // nothing to ask

    const apiBase = cfg.api || ENSEMBL_API;
    // `transcript` is requested as well so each exon can be attributed to its
    // GENE: exon features only carry a transcript Parent, and a window can hold
    // several genes whose features would otherwise be indistinguishable.
    const url = `${apiBase}/overlap/region/${species}/${chrom}:${start}..${end}`
              + `?feature=gene;feature=transcript;feature=exon;feature=cds`
              + `;content-type=application/json`;
    try {
        const response = await ensemblFetch(url);
        if (!response.ok) return empty;
        const features = await response.json();
        if (!Array.isArray(features)) return empty;
        const of = t => features.filter(f => (f.feature_type || '') === t);

        const genes = of('gene').map(g => ({
            id: g.gene_id || g.id, name: g.external_name || g.gene_id,
            start: g.start, end: g.end, strand: g.strand, biotype: g.biotype
        }));

        // transcript -> gene, so exons and CDS can be grouped per gene, plus
        // which transcript Ensembl itself calls canonical.
        const txGene = {};
        const canonicalOf = {};
        of('transcript').forEach(t => {
            const tid = t.transcript_id || t.id;
            if (!tid) return;
            const gid = t.Parent || t.gene_id;
            txGene[tid] = gid;
            if (t.is_canonical && gid) canonicalOf[gid] = tid;
        });

        const allExons = of('exon').map(e => ({
            id: e.exon_id || e.id, start: e.start, end: e.end,
            Parent: e.Parent || e.transcript_id
        }));
        const allCDS = of('cds').map(c => ({
            start: c.start, end: c.end,
            Parent: c.Parent || c.transcript_id
        }));

        // ONE transcript per gene, chosen by most coding bases (longest span as
        // a tie-break). Without this, alternative transcripts stack their exons
        // on top of each other and the drawn structure is unreadable, and
        // intronic space looks exonic because some isoform covers it.
        const codingByTx = {};
        allCDS.forEach(c => {
            codingByTx[c.Parent] = (codingByTx[c.Parent] || 0) + (c.end - c.start + 1);
        });
        const spanByTx = {};
        allExons.forEach(e => {
            const s = spanByTx[e.Parent] || { start: Infinity, end: -Infinity };
            s.start = Math.min(s.start, e.start); s.end = Math.max(s.end, e.end);
            spanByTx[e.Parent] = s;
        });
        // ONE TRANSCRIPT PER GENE, AND IT IS THE CANONICAL ONE. Everything the
        // tool reports - region labels, exon IDs, the guide table - is derived
        // from the canonical transcript, so the picture has to be drawn from
        // the same set or the two disagree.
        //
        // A gene whose canonical transcript does not reach this window is
        // therefore NOT shown at all. That is the difference between the
        // canonical/MANE view and a comprehensive one: TP53's window contains
        // no part of WRAP53's canonical transcript (7,688,477-7,703,502) but
        // does contain seven non-canonical WRAP53 transcripts, so drawing one
        // of those made TP53 and WRAP53 look like overlapping genes in a view
        // whose labels say they are not.
        //
        // `is_canonical` is returned by /overlap/region for every Ensembl
        // division checked - vertebrates, plants, fungi and bacteria - so this
        // rule applies uniformly. The most-coding fallback is kept only for the
        // case where NO transcript in the response carries the flag at all.
        const anyCanonical = Object.keys(canonicalOf).length > 0;
        const chosenTx = {};          // geneId -> {tid,...}
        if (anyCanonical) {
            Object.entries(canonicalOf).forEach(([gid, tid]) => {
                chosenTx[gid] = { tid, canonical: true };
            });
        } else {
            Object.keys(spanByTx).forEach(tid => {
                const gid = txGene[tid];
                if (!gid) return;
                const best = chosenTx[gid];
                const score = codingByTx[tid] || 0;
                const span = spanByTx[tid].end - spanByTx[tid].start;
                if (!best || score > best.score || (score === best.score && span > best.span)) {
                    chosenTx[gid] = { tid, score, span, canonical: false };
                }
            });
        }
        const keep = new Set(Object.values(chosenTx).map(x => x.tid));
        // Drop genes represented here only by non-canonical transcripts.
        const keptGenes = new Set(Object.keys(chosenTx));

        const tag = f => ({ ...f, gene: txGene[f.Parent] || null });
        return {
            genes: genes.filter(g => keptGenes.has(g.id)),
            exons: allExons.filter(e => keep.has(e.Parent)).map(tag),
            cds: allCDS.filter(c => keep.has(c.Parent)).map(tag),
            transcriptOfGene: chosenTx,
            annotated: true
        };
    } catch (err) {
        console.warn('Region annotation lookup failed:', err);
        return empty;
    }
}

async function getExons(geneId) {
    const apiBase = GENOME_CONFIG[currentGenome].api || ENSEMBL_API;
    const response = await ensemblFetch(`${apiBase}/overlap/id/${geneId}?species=${GENOME_CONFIG[currentGenome].ensembl};feature=exon;content-type=application/json`);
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
        const response = await ensemblFetch(`${apiBase}/lookup/id/${geneId}?species=${GENOME_CONFIG[currentGenome].ensembl};expand=1;content-type=application/json`);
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
        // Don't silently fall back to gene boundaries when Ensembl is down
        if (e.ensemblUnavailable) throw e;
        console.warn('Error fetching canonical transcript:', e);
        return null;
    }
}

// Exons and CDS from the shipped structure file, for assemblies Ensembl no
// longer serves. Returns getCDS()'s shape, including a `canonical` object with
// an Exon list, so both search flows take their normal canonical-transcript
// path and never reach the Ensembl-only getExons().
async function getCDSLocal(geneId) {
    const structure = await loadLocalStructure(currentGenome);
    const entry = structure && structure[geneId];
    // No structure for this gene — the callers fall back to gene boundaries.
    if (!entry) return { cds: [], transcriptId: null, canonical: null };
    const exons = entry.e.map(([start, end], i) => ({
        id: `${entry.t}.E${i + 1}`, start: start, end: end
    }));
    return {
        cds: entry.c.map(([start, end]) => ({
            id: entry.t, start: start, end: end, type: 'cds'
        })),
        transcriptId: entry.t,
        canonical: {
            id: entry.t,
            start: Math.min(...entry.e.map(x => x[0])),
            end: Math.max(...entry.e.map(x => x[1])),
            Exon: exons
        }
    };
}

async function getCDS(geneId) {
    if (GENOME_CONFIG[currentGenome].local_only) return await getCDSLocal(geneId);
    // 1. Try to get canonical transcript first
    const canonical = await getCanonicalTranscript(geneId);
    const targetTid = canonical ? canonical.id : null;

    const apiBase = GENOME_CONFIG[currentGenome].api || ENSEMBL_API;
    const response = await ensemblFetch(`${apiBase}/overlap/id/${geneId}?species=${GENOME_CONFIG[currentGenome].ensembl};feature=cds;content-type=application/json`);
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
function findAllGuides(sequence, cds, exons, geneStart, protein = 'cas9', geneStrand = '+', geneSpans = null, spacerLenOverride = null) {
    const guides = [];
    const seq = sequence.toUpperCase();
    const config = PROTEIN_CONFIG[protein];
    const { pamLen, pamOrientation } = config;
    // Taken from the job, never written back into PROTEIN_CONFIG, which is
    // shared by every job this page runs. Anything outside the offered range
    // falls back to the protein's own length rather than producing guides of
    // a nonsense length.
    const spacerLen = (Number.isInteger(spacerLenOverride)
                       && spacerLenOverride >= 16 && spacerLenOverride <= 25)
                      ? spacerLenOverride : config.spacerLen;

    /**
     * Helper function to determine region type based on guide position
     * Checks if the guide (spacer only) overlaps CDS, Exon, or Intron
     */
    function classifyGuideRegion(guideStart, guideEnd, cdsRegions, exonRegions, geneSpans = null) {
        // geneSpans === null means "no gene-span information available", which
        // is the case for every gene-mode job: the search window IS one gene,
        // so everything in it is exon, UTR or intron by construction and the
        // original logic below is correct. An ARRAY (even an empty one) means
        // the caller located the sequence and fetched annotation for the
        // region, so a guide can legitimately lie outside every gene.
        if (Array.isArray(geneSpans)) {
            const overlapsAny = regions => Array.isArray(regions) && regions.some(r =>
                !(guideEnd < r.start || guideStart > r.end));

            if (!Array.isArray(exonRegions) || !exonRegions.some(e =>
                    !(guideEnd < e.start || guideStart > e.end))) {
                // No exon here. Inside a gene it is a real intron; inside no
                // gene at all it is intergenic. Never guess between the two.
                return overlapsAny(geneSpans)
                    ? { regionType: 'Intron', exonId: 'N/A' }
                    : { regionType: 'Intergenic', exonId: 'N/A' };
            }
            // In an exon: fall through to the shared Exon/UTR split below.
        }

        // No annotation at all (pasted or NCBI sequence): nothing can be said
        // about the region. Stored as "-" rather than a fabricated "Intron";
        // the Location column is hidden for these jobs either way.
        if (!Array.isArray(exonRegions) || exonRegions.length === 0) {
            return { regionType: '-', exonId: 'N/A' };
        }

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

            // Classify based on the guide (spacer) position only
            const guideStart = pamOrientation === '3prime' ? i : i + pamLen;
            const guideEnd = guideStart + spacerLen - 1;
            const { regionType, exonId } = classifyGuideRegion(guideStart, guideEnd, cds, exons, geneSpans);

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
            const { regionType, exonId } = classifyGuideRegion(guideStart, guideEnd, cds, exons, geneSpans);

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
    // Blank, not "No description": Ensembl returns null for most plant genes
    // and a placeholder only takes up the line without saying anything.
    document.getElementById('geneDescription').textContent = geneInfo.description || '';

    // Which genome the guides were designed against.
    const speciesEl = document.getElementById('species');
    if (speciesEl) {
        const pair = GENOME_SPECIES[currentGenome];
        speciesEl.textContent = pair ? `${pair[0]} (${pair[1]})` : (currentGenome || '');
    }
    const displayStart = geneInfo.genomicStart || geneInfo.start;
    const displayEnd = geneInfo.genomicEnd || geneInfo.end;
    document.getElementById('chromosome').textContent = `Chr${geneInfo.chromosome}:${displayStart.toLocaleString()}-${displayEnd.toLocaleString()}`;
    document.getElementById('location').textContent = `${(displayEnd - displayStart + 1).toLocaleString()} bp`;

    // Show Gene ID and transcript ID
    const geneIdText = `Gene: ${geneInfo.id}`;
    const transcriptId = cds.length > 0 && cds[0].transcript_id ? ` | Transcript: ${cds[0].transcript_id}` : '';
    document.getElementById('strand').textContent = (geneInfo.strand === 1 ? 'Forward (+)' : 'Reverse (-)') + ' | ' + geneIdText + transcriptId;
    document.getElementById('guideCount').textContent = guides.length;
    const countLabel = document.querySelector('.guide-count .count-label');
    if (countLabel) {
        // The chosen spacer length, read off the guides themselves rather than
        // from currentSpacerLen, so a job reopened by URL reports the length it
        // was actually run at even if the selector has since been changed.
        // "nt" rather than "bp": it matches the selector's own wording and stays
        // distinct from the card's "Length: N bp", which is the locus size.
        const shownLen = (guides[0] && guides[0].spacer)
            ? guides[0].spacer.length : currentSpacerLen;
        let label = 'Guide Sequences';
        if (shownLen) label += ` · ${shownLen} nt`;
        countLabel.textContent = label;
    }

    // Store guides globally for filtering and pagination
    window.allGuides = guides;
    window.filteredGuides = [...guides];
    window.currentPage = 1;
    window.pageSize = GUIDES_PER_PAGE;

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

    // Every job is placed in the genome - a sequence that cannot be located is
    // refused - so the Location column, the Region filter and the UCSC button
    // always apply.
    const locGroup = document.getElementById('locationFilterGroup');
    if (locGroup) locGroup.style.display = '';
    const locHeader = document.getElementById('locationHeader');
    if (locHeader) locHeader.style.display = '';
    const ucscBtn = document.getElementById('ucscBtn');
    if (ucscBtn) ucscBtn.style.display = '';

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


// Pagination (fixed page size; no "All" option, which froze the browser on large jobs)
const GUIDES_PER_PAGE = 50;

function updatePaginationInfo() {
    const total = window.filteredGuides.length;
    window.pageSize = GUIDES_PER_PAGE;

    const totalPages = Math.ceil(total / window.pageSize);
    const start = (window.currentPage - 1) * window.pageSize + 1;
    const end = Math.min(window.currentPage * window.pageSize, total);

    // The "Guide RNA List (n of m)" header was removed, so these two elements
    // no longer exist. Guarded rather than deleted: the counts are still
    // computed and would be written straight back if the header returns, and
    // an unguarded assignment here threw and stopped the whole table
    // rendering.
    const shownEl = document.getElementById('displayedCount');
    if (shownEl) shownEl.textContent = total > 0 ? end - start + 1 : 0;
    const totalEl = document.getElementById('totalCount');
    if (totalEl) totalEl.textContent = total;
    document.getElementById('pageInfo').textContent = `Page ${window.currentPage} of ${totalPages || 1}`;

    // Update button states
    document.getElementById('firstPageBtn').disabled = window.currentPage === 1;
    document.getElementById('prevPageBtn').disabled = window.currentPage === 1;
    document.getElementById('nextPageBtn').disabled = window.currentPage >= totalPages;
    document.getElementById('lastPageBtn').disabled = window.currentPage >= totalPages;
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
        cell.colSpan = 15;  // #, Seq, Pos, Strand, GC, CNN, RNN, MM0-MM5, Location, Actions
        cell.style.textAlign = 'center';
        cell.style.padding = '2rem';
        cell.style.color = '#718096';
        // "No guides match the current filters" was shown even when the job
        // found none at all, which is a different and much more likely thing:
        // measured on rice, about 79% of 100 bp windows contain no TTGAT site.
        const none = !window.allGuides || window.allGuides.length === 0;
        const tam = (PROTEIN_CONFIG[currentProtein] || {}).pamSequence;
        cell.textContent = none
            ? `No guide RNA sites in this region: the selected TnpB ortholog's TAM`
              + `${tam ? ' (' + tam + ')' : ''} does not occur here.`
            : 'No guides match the current filters';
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
            cellSeq.innerHTML = `<span class="sequence-spacer">${escapeHtml(guide.spacer)}</span><span class="sequence-pam">${escapeHtml(guide.pam)}</span>`;
        } else {
            // TnpB (5' PAM): Biologically 5' is always PAM-Spacer
            // This is the biologically correct order for TnpB
            cellSeq.innerHTML = `<span class="sequence-pam">${escapeHtml(guide.pam)}</span><span class="sequence-spacer">${escapeHtml(guide.spacer)}</span>`;
        }

        // Position
        const cellPos = row.insertCell();
        cellPos.className = 'position-cell';
        
        // Add info icon if issues exist (styled as small superscript)
        const issues = (guide.quality?.issues || []).concat(guide.quality?.warnings || []);
        let infoHtml = '';
        if (issues.length > 0) {
            infoHtml = `<sup class="warning-sup" title="${escapeHtml(issues.join('\n'))}" style="cursor:help; color:#f59e0b; font-size:0.75rem; margin-left:1px; vertical-align:top; font-weight:bold; background:transparent !important; border:none !important;">!</sup>`;
        }
        cellPos.innerHTML = `<span>${escapeHtml(guide.genomicPosition.toLocaleString())}</span>${infoHtml}`;

        // Strand (Genomic)
        const cellStrand = row.insertCell();
        const strandClass = guide.strand === '+' ? 'forward' : 'reverse';
        cellStrand.innerHTML = `<span class="strand-badge ${strandClass}">${escapeHtml(guide.strand)}</span>`;

        // GC%
        const cellGC = row.insertCell();
        const gc = parseFloat(guide.gcContent);
        let gcClass = 'gc-optimal';
        if (gc < 40) gcClass = 'gc-low';
        if (gc > 60) gcClass = 'gc-high';
        cellGC.innerHTML = `<span class="gc-badge ${gcClass}">${escapeHtml(guide.gcContent)}%</span>`;

        // CNN and RNN scores are shown as plain numbers with no colour band.
        // The thresholds that used to colour them (>=60 green, >=40 amber) were
        // absolute cut-offs on an uncalibrated scale: scoring every candidate
        // guide at the five loci in the manuscript returned 0 of 323 guides at
        // or above 60, so the top band was unreachable and 99.4% of guides were
        // marked red. No threshold separating efficient from inefficient guides
        // has been established for TnpB, so colour is reserved for the columns
        // that rest on sequence or annotation facts (off-target counts, region).
        const plain = 'display:inline-block;width:50px;text-align:center;font-variant-numeric:tabular-nums;';
        const cellCNNEff = row.insertCell();
        cellCNNEff.innerHTML = `<span style="${plain}">${fmtScore(guide.cnnEfficiency)}</span>`;

        const cellRNNEff = row.insertCell();
        cellRNNEff.innerHTML = `<span style="${plain}">${fmtScore(guide.rnnEfficiency)}</span>`;

        // MM0–MM5. "–" means the count is unknown rather than zero: either the
        // off-targets were not analysed for this guide, or the job predates
        // the search depth being raised to five mismatches.
        for (let mm = 0; mm <= 5; mm++) {
            const cell = row.insertCell();
            cell.className = `mm-cell mm-${mm}-bg`;
            if (!guide.offTargetCounts) {
                cell.textContent = '–';
                cell.title = 'Off-targets were not analysed for this guide';
            } else if (guide.offTargetCounts[mm] === undefined) {
                cell.textContent = '–';
                cell.title = `This job was run before the search depth was raised, so ${mm}-mismatch sites were not enumerated`;
            } else {
                cell.textContent = guide.offTargetCounts[mm];
            }
        }

        // Location
        {
            const cellLocation = row.insertCell();
            const regionType = guide.regionType || 'Unknown';
            const exonId = guide.exonId && guide.exonId !== 'N/A' ? ` (${guide.exonId})` : '';
            let locationClass = 'location-intron';
            if (regionType === 'Exon') locationClass = 'location-exon';
            cellLocation.innerHTML = `<span class="location-badge ${locationClass}">${escapeHtml(regionType + exonId)}</span>`;
        }

        // Action Buttons (Design Primers)
        const cellActions = row.insertCell();
        cellActions.className = 'action-cell';
        cellActions.style.textAlign = 'center';
        cellActions.innerHTML = `
            <button class="action-btn action-btn-primers" onclick="viewGuideInfo(${globalIdx}); event.stopPropagation();"
                    title="Design primers and view detailed off-targets"
                    aria-label="Design primers for guide ${globalIdx + 1}">Primers</button>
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
        total_offtargets: Object.values(guide.offTargetCounts || {}).reduce((a, b) => a + Number(b || 0), 0),
        offtargets_analyzed: guide.offTargetsAnalyzed === false ? '0' : '1',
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

    // Neighbouring genes (gene mode) and the per-gene rows of a located
    // submitted sequence. Both are display-only; results are unaffected.
    // Set from the job's stored results when the page renders them.
    const _res = window.__extraGeneTracks || {};
    browserState.otherExons = _res.otherExons || [];
    browserState.otherCDS = _res.otherCDS || [];
    browserState.genes = _res.genes || null;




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
                    const html = `<strong>Guide ${escapeHtml(info.rank)}</strong><br/>` + // Display Rank (e.g. #1)
                        `<strong>Position:</strong> ${parseInt(info.position).toLocaleString()}<br/>` +
                        `<strong>Strand:</strong> ${escapeHtml(info.strand)}<br/>` +
                        `<strong>CNN Efficiency:</strong> ${escapeHtml(info.cnnEfficiency)}${info.cnnEfficiency === NO_SCORE ? '' : '%'}<br/>` +
                        `<strong>RNN Efficiency:</strong> ${escapeHtml(info.rnnEfficiency)}${info.rnnEfficiency === NO_SCORE ? '' : '%'}<br/>` +
                        `<strong>Sequence:</strong> ${escapeHtml(info.sequence)}<br/>` +
                        `<strong>GC:</strong> ${escapeHtml(info.gc)}%` +
                        (info.issues ? `<br/><strong>Issues:</strong> ${escapeHtml(info.issues)}` : '');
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
                    const html = `<strong>${escapeHtml(info.geneName)}</strong> - Exon ${escapeHtml(info.exonNumber)} of ${escapeHtml(info.totalExons)}<br/>` +
                        `<strong>Transcript:</strong> ${escapeHtml(info.transcriptId)}<br/>` +
                        `<strong>Type:</strong> ${typeLabel}<br/>` +
                        `<strong>Strand:</strong> ${escapeHtml(info.strand)}<br/>` +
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
    // The primer page shares browserState but owns a different renderer.
    // Drawing here would replace its primer view with an empty gene track, so
    // send the call where it belongs. Guarding inside the function covers every
    // caller, including any added later.
    if (browserState && browserState.mode === 'primer') {
        renderPrimerView();
        return;
    }
    const svg = browserState.svg;
    const { sequence, guides, exons, geneStart, viewStart, viewEnd } = browserState;

    while (svg.firstChild) svg.removeChild(svg.firstChild);

    const width = svgLayoutWidth(svg);
    // Height follows the CONTENT instead of being a fixed 380. The tracks end
    // at the bottom of the reverse-strand guide row, which for a single gene
    // row is y=305, so a fixed 380 left ~75 px of empty space below the last
    // guide and pushed the guide table off a 100%-zoom screen. The gene track
    // grows with the number of gene rows, so this is computed, not constant.
    const bpForLayout = (viewEnd - viewStart) / Math.max(1, width);
    const geneH = geneTrackHeight(width, bpForLayout);
    const rowsPlus = guideRowsNeeded('+', width, bpForLayout);
    const rowsMinus = guideRowsNeeded('-', width, bpForLayout);
    const trackPlusH = guideTrackHeight(rowsPlus);
    const trackMinusH = guideTrackHeight(rowsMinus);
    const lastTrackBottom = 80 + geneH + 20            // first guide track top
                            + trackPlusH + 5           // gap to the second
                            + trackMinusH;             // end of the second
    const height = lastTrackBottom + 8;                // small breathing room

    // Every element below is positioned in pixels measured from the on-screen
    // width. Without a viewBox the drawing does not scale when the box width
    // changes, so printing (where the page is a different width) left the
    // contents overflowing and clipped, with the guide rectangles crowding into
    // a black band of overlapping strokes at the right edge. The viewBox makes
    // the whole drawing scale to whatever width it is given. On screen the box
    // equals the viewBox, so the mapping stays 1:1 and tooltip positioning,
    // which uses getBoundingClientRect, is unaffected.
    svg.setAttribute('viewBox', `0 0 ${Math.max(1, Math.round(width))} ${height}`);
    // Without this the element keeps the 380 from the HTML and the saved space
    // reappears as blank canvas.
    svg.setAttribute('height', height);
    svg.setAttribute('preserveAspectRatio', 'xMinYMin meet');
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
    const geneTop = 80;                              // geneH computed above, for
    renderGeneTrack(svg, geneTop, width, bpPerPx, geneH);  // the SVG height


    // Guide tracks follow the gene track rather than sitting at fixed 180/245,
    // so widening the gene rows (to keep exons a readable size) pushes these
    // down instead of overlapping them. The 20 px gap matches the old layout
    // (gene track 80..160, first guide track at 180).
    const guideTop = geneTop + geneH + 20;
    renderGuideTrack(svg, guideTop, '+', width, bpPerPx, trackPlusH);
    renderGuideTrack(svg, guideTop + trackPlusH + 5, '-', width, bpPerPx, trackMinusH);

}


function renderSequenceTrack(svg, y, width, bpPerPx) {
    const { sequence, exons, geneStart, viewStart, viewEnd } = browserState;
    const h = 50;

    const bg = createSVGElement('rect', { x: 0, y, width, height: h, fill: '#f8f9fa', stroke: '#e5e7eb', 'stroke-width': 1 });
    svg.appendChild(bg);

    const label = createSVGElement('text', { x: 10, y: y + 15, fill: '#1f2937', 'font-size': '13', 'font-weight': 'bold' });
    label.textContent = 'SEQUENCE';
    svg.appendChild(label);

    // Explicit Genomic Directionality Labels.
    // These sit on the track's TOP line, not at y+43: that is the baseline the
    // base letters use, so at viewStart = 0 the first base was drawn straight
    // on top of the "5'" text (a red T over it, as reported).
    // y+25 is the only free strip in this 50 px track: the "SEQUENCE" title
    // occupies y+15, the colour band starts at y+28, and the base letters use
    // y+43 - which is where these labels used to be, so at viewStart = 0 the
    // first base was drawn on top of the "5'" text.
    const leftLabel = createSVGElement('text', { x: 10, y: y + 25, fill: '#64748b', 'font-size': '10', 'font-weight': '800' });
    leftLabel.textContent = "5'"; // Genomic Forward 5'
    svg.appendChild(leftLabel);

    const rightLabel = createSVGElement('text', { x: width - 10, y: y + 25, fill: '#64748b', 'font-size': '10', 'font-weight': '800', 'text-anchor': 'end' });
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
            // shifted left of the 3' label at width-10
            const legendText = createSVGElement('text', { x: width - 115 + (i * 20), y: y + 15, fill: colors[nuc], 'font-size': '10', 'font-weight': 'bold' });
            legendText.textContent = nuc;
            svg.appendChild(legendText);
        });
    } else {
        // Zoomed out, one pixel covers many bases. Draw ONE SOLID BLOCK per
        // pixel column, coloured by the base that dominates that column, so
        // the track reads as a dense sequence bar - the same look as the
        // per-base bars when zoomed in, just compressed. (A stacked
        // composition chart was tried first and read as a graph, not as
        // sequence.) The track used to be blank here apart from a "zoom in"
        // warning, so it was only ever coloured after zooming.
        const bandTop = y + 28, bandH = 20;
        const cols = Math.max(1, Math.floor(width));
        const colors = { 'A': '#10b981', 'C': '#3b82f6', 'G': '#f59e0b', 'T': '#ef4444' };
        for (let c = 0; c < cols; c++) {
            // The view is padded, so when fully zoomed out viewStart is
            // NEGATIVE (resetView sets -padding) and the first columns lie
            // before the sequence begins. Clamping from/to without checking
            // made every one of those columns sample base 0 and draw it, which
            // painted a solid bar of base 0's colour across the whole 5' margin
            // - visible only when zoomed out. Columns wholly outside the
            // sequence must draw nothing.
            const rawFrom = viewStart + c * bpPerPx;
            const rawTo = viewStart + (c + 1) * bpPerPx;
            if (rawTo <= 0 || rawFrom >= sequence.length) continue;
            const from = Math.max(0, Math.floor(rawFrom));
            const to = Math.min(sequence.length, Math.max(from + 1, Math.ceil(rawTo)));
            const counts = { A: 0, C: 0, G: 0, T: 0 };
            let n = 0;
            for (let i = from; i < to; i++) {
                const b = sequence[i].toUpperCase();
                if (counts[b] !== undefined) { counts[b]++; n++; }
            }
            if (!n) continue;
            let best = 'A';
            for (const b of ['C', 'G', 'T']) if (counts[b] > counts[best]) best = b;
            svg.appendChild(createSVGElement('rect', {
                x: c, y: bandTop, width: 1.05, height: bandH,
                fill: colors[best], class: 'sequence-base'
            }));
        }
        ['A', 'T', 'C', 'G'].forEach((nuc, i) => {
            const t = createSVGElement('text', {
                x: width - 115 + (i * 20), y: y + 15, fill: colors[nuc],
                'font-size': '10', 'font-weight': 'bold'
            });
            t.textContent = nuc;
            svg.appendChild(t);
        });
    }
}


/**
 * Draw one row per gene for a located submitted sequence.
 *
 * Each gene gets its own backbone across ITS OWN span (so no line is drawn
 * where there is no gene), its own chevron direction (genes in one window
 * often sit on opposite strands), and only its own exons, with CDS drawn thick
 * and UTR thin. The gaps left between a gene's own exons are its introns; the
 * space outside every backbone is intergenic.
 *
 * Rows are fitted inside the existing track height rather than extending it,
 * so nothing below the gene track moves and gene mode's layout is untouched.
 */
/**
 * Height the gene track needs: one row per LANE after packing, plus the
 * heading. Mirrors the lane assignment in renderMultiGeneRows() - a gene joins
 * an existing row unless it collides - so the track is exactly as tall as the
 * drawing requires and no taller.
 */
function geneTrackHeight(svgWidth, bpPerPx) {
    const genes = browserState.genes;
    if (!Array.isArray(genes) || !genes.length) return GENE_TRACK_HEIGHT;
    const { viewStart, exons } = browserState;
    const all = [...(exons || []), ...(browserState.otherExons || [])];
    const laneEnd = [];
    [...genes].sort((a, b) => a.start - b.start).forEach(g => {
        const mine = all.filter(e => e.gene === g.id);
        const from = mine.length ? Math.min(...mine.map(e => e.start)) : g.start;
        const to = mine.length ? Math.max(...mine.map(e => e.end)) : g.end;
        const gx1 = Math.max(0, (from - viewStart) / bpPerPx);
        const gx2 = Math.min(svgWidth, (to - viewStart) / bpPerPx);
        if (gx2 <= 0 || gx1 >= svgWidth) return;
        const caption = `${g.name || g.id} (${g.strandSymbol})`;
        const occupiedEnd = Math.max(gx2, gx1 + caption.length * 5.2);
        let lane = laneEnd.findIndex(end => end + 10 <= gx1);
        if (lane === -1) lane = laneEnd.length;
        if (lane >= GENE_TRACK_MAX_ROWS) return;
        laneEnd[lane] = Math.max(laneEnd[lane] || 0, occupiedEnd);
    });
    const rows = Math.max(1, laneEnd.length);
    return Math.max(GENE_TRACK_HEIGHT, 30 + rows * GENE_ROW_HEIGHT);
}


function renderMultiGeneRows(svg, y, h, svgWidth, bpPerPx, centerY, opts = {}) {
    const { viewStart, viewEnd } = browserState;
    const exons = opts.exons || browserState.exons;
    const cds = opts.cds || browserState.cds;
    const genes = [...(opts.genes || browserState.genes)].sort((a, b) => a.start - b.start);

    // Row height is set so the features inside it stay the size they were in
    // the original single-gene track (CDS 14, UTR 8): shrinking them to 8/5 to
    // fit three rows into 80 px made exons small and the CDS/UTR difference
    // hard to see. The TRACK grows to fit the rows instead - see
    // geneTrackHeight() and the caller, which moves the guide tracks down.
    const ROW_H = GENE_ROW_HEIGHT;
    const top = y + 22;                       // below the track heading
    const avail = Math.max(ROW_H, h - 26);
    const MAX_ROWS = Math.max(1, Math.min(opts.maxRows || GENE_TRACK_MAX_ROWS,
                                          Math.floor(avail / ROW_H)));
    const rowH = ROW_H;

    // Pack genes into as few rows as possible, the way UCSC and Ensembl do:
    // a gene shares a row with any gene it does not collide with, and only a
    // real collision opens a new row. Giving every gene its own row implied
    // that genes were overlapping when they were merely neighbours.
    // Strand is NOT used to separate rows - direction is already shown by the
    // chevrons, the 3' arrowhead and the (+/-) in each label - so two
    // non-overlapping genes on opposite strands correctly share one row.
    // The name is drawn from the gene's left edge, so a row is occupied by the
    // WIDER of the gene's span and its label; otherwise a following gene's
    // features would sit under the previous gene's name.
    const GAP = 10;                       // px of clear space between genes
    const laneEnd = [];                   // lane index -> rightmost px used
    const placed = [];
    genes.forEach(g => {
        // The backbone must span the TRANSCRIPT that is actually drawn, not the
        // gene record. A gene span covers every isoform, so it is routinely
        // wider than the one transcript whose exons are shown - WRAP53's gene
        // starts 2,406 bp before its canonical transcript - and drawing the
        // gene span painted that overhang as an intron the transcript does not
        // have. Fall back to the gene span only when no exon of this gene is in
        // view, where the span is all we know.
        const mine = (exons || []).filter(e => e.gene === g.id);
        const from = mine.length ? Math.min(...mine.map(e => e.start)) : g.start;
        const to = mine.length ? Math.max(...mine.map(e => e.end)) : g.end;
        const gx1 = Math.max(0, (from - viewStart) / bpPerPx);
        const gx2 = Math.min(svgWidth, (to - viewStart) / bpPerPx);
        if (gx2 <= 0 || gx1 >= svgWidth) return;          // not in view
        const caption = `${g.name || g.id} (${g.strandSymbol})`;
        const occupiedEnd = Math.max(gx2, gx1 + caption.length * 5.2);
        let lane = laneEnd.findIndex(end => end + GAP <= gx1);
        if (lane === -1) { lane = laneEnd.length; }
        if (lane >= MAX_ROWS) return;                     // counted as hidden
        laneEnd[lane] = Math.max(laneEnd[lane] || 0, occupiedEnd);
        // Whether the transcript is CUT OFF at a window edge, taken from the
        // clip flags rather than guessed from pixels: a transcript that merely
        // ENDS at the edge is indistinguishable by position from one that
        // continues past it, and only the former has an end to mark.
        const cutLeft = mine.some(e => e.clippedStart);
        const cutRight = mine.some(e => e.clippedEnd);
        placed.push({ g, lane, gx1, gx2, caption, cutLeft, cutRight });
    });
    const shown = placed;

    // Now that a row can hold more than one gene, each gene's blank space ends
    // where its neighbour on the SAME row begins - otherwise the faint
    // direction arrows are drawn across the next gene's features.
    const byLane = {};
    placed.forEach(e => { (byLane[e.lane] = byLane[e.lane] || []).push(e); });
    Object.values(byLane).forEach(list => {
        list.sort((a, b) => a.gx1 - b.gx1);
        list.forEach((e, i) => {
            // The gap between two genes on one row is SPLIT AT ITS MIDPOINT:
            // the left gene's arrows reach the midpoint and the right gene's
            // start from it, so no position in the gap ever carries two sets
            // of arrows. Before this, both neighbours filled the whole gap and
            // it showed as doubled arrows.
            if (i === 0) {
                e.freeLeft = 0;
            } else {
                const prev = list[i - 1];
                const prevEnd = Math.max(prev.gx2, prev.gx1 + prev.caption.length * 5.2);
                e.freeLeft = (prevEnd + e.gx1) / 2;
            }
            if (i === list.length - 1) {
                e.freeRight = svgWidth;
            } else {
                e.freeRight = (e.gx2 + list[i + 1].gx1) / 2;
            }
        });
    });

    shown.forEach(({ g, lane, gx1, gx2, caption, freeLeft, freeRight,
                     cutLeft, cutRight }) => {
        // Each row is split: the gene name sits in the upper part, the
        // backbone and exons in the lower part. Drawing the name at the row's
        // centre put it straight on top of the backbone and the exon boxes.
        const rowTop = top + rowH * lane;
        // 30 px row: name in the top ~12 px (9 px glyphs plus descenders),
        // features centred at +22 so a 14 px exon spans 15..29 and never
        // touches the text above it.
        const labelBaseline = rowTop + 10;
        const cy = rowTop + 22;
        const fwdGene = g.strandSymbol === '+';

        // backbone across this gene only
        svg.appendChild(createSVGElement('line', {
            x1: gx1, y1: cy, x2: gx2, y2: cy, stroke: '#f87171', 'stroke-width': 2
        }));
        // chevrons in THIS gene's direction
        for (let cx = gx1 + 16; cx < gx2 - 8; cx += 46) {
            svg.appendChild(createSVGElement('polyline', {
                points: g.strandSymbol === '+'
                    ? `${cx},${cy - 3} ${cx + 4},${cy} ${cx},${cy + 3}`
                    : `${cx},${cy - 3} ${cx - 4},${cy} ${cx},${cy + 3}`,
                fill: 'none', stroke: '#ef4444', 'stroke-width': 1.5, opacity: 0.9
            }));
        }

        // A solid arrowhead at the gene's 3' end. Chevrons alone are easy to
        // miss and a gene narrower than ~24 px gets none at all, yet strand is
        // exactly what matters when neighbouring genes are antisense to each
        // other. Drawn ONLY when that end is really in view: for a gene running
        // past the window edge the backbone was clamped, so an arrowhead there
        // would assert an end that is not in the submitted sequence.
        const tipAtRight = fwdGene;
        // Mark the 3' end only when the drawn transcript genuinely ends inside
        // the window on that side.
        const endInView = tipAtRight ? !cutRight : !cutLeft;
        if (endInView && gx2 - gx1 > 6) {
            const tx = tipAtRight ? gx2 : gx1;
            const bx = tipAtRight ? gx2 - 6 : gx1 + 6;
            svg.appendChild(createSVGElement('polygon', {
                points: `${tx},${cy} ${bx},${cy - 4} ${bx},${cy + 4}`,
                fill: '#ef4444', opacity: 0.95
            }));
        }

        // Direction arrows in the BLANK part of this gene's row - the space
        // to the left and right of the gene, where no exon or intron is drawn.
        // Kept faint so they read as a direction hint for the row and are not
        // mistaken for the gene extending further; the gene's real limits stay
        // the backbone and its 3' arrowhead. Nothing is added inside the gene.
        // A gene clipped at a window edge has no blank space on that side, so
        // the loops below draw nothing there and no direction is implied past
        // the end of the submitted sequence.
        const blankStep = 24;
        const leftLimit = Math.max(4, (freeLeft || 0) + 6);
        const rightLimit = Math.min(svgWidth - 4, (freeRight === undefined ? svgWidth : freeRight) - 6);
        for (let bx = gx1 - 10; bx > leftLimit; bx -= blankStep) {
            svg.appendChild(createSVGElement('polyline', {
                points: fwdGene
                    ? `${bx},${cy - 2.5} ${bx + 3.5},${cy} ${bx},${cy + 2.5}`
                    : `${bx},${cy - 2.5} ${bx - 3.5},${cy} ${bx},${cy + 2.5}`,
                fill: 'none', stroke: '#ef4444', 'stroke-width': 1.2,
                'stroke-linecap': 'round', opacity: 0.3, class: 'row-direction'
            }));
        }
        for (let bx = gx2 + 10; bx < rightLimit; bx += blankStep) {
            svg.appendChild(createSVGElement('polyline', {
                points: fwdGene
                    ? `${bx},${cy - 2.5} ${bx + 3.5},${cy} ${bx},${cy + 2.5}`
                    : `${bx},${cy - 2.5} ${bx - 3.5},${cy} ${bx},${cy + 2.5}`,
                fill: 'none', stroke: '#ef4444', 'stroke-width': 1.2,
                'stroke-linecap': 'round', opacity: 0.3, class: 'row-direction'
            }));
        }

        const mine = f => f.gene === g.id;
        const myExons = (exons || []).filter(mine);
        const myCDS = (cds || []).filter(mine);
        // Same proportions as the original single-gene track, so a coding exon
        // still reads as clearly thicker than a UTR.
        const exonH = 14;
        const utrH = 8;

        // Exon numbering, counted from the gene's own 5' end, so a minus-strand
        // gene numbers from the high coordinate as gene mode does.
        const ordered = [...myExons].sort((a, b) => a.start - b.start);
        const exonNumberOf = ex => {
            const i = ordered.findIndex(o => o.start === ex.start && o.end === ex.end);
            return fwdGene ? i + 1 : ordered.length - i;
        };
        const inCDS = ex => myCDS.some(c => !(ex.end < c.start || ex.start > c.end));

        myExons.forEach(ex => {
            if (ex.end < viewStart || ex.start > viewEnd) return;
            // Same classes and data the single-gene renderer uses, so the
            // existing tooltip handler works here with no new wiring.
            const g0 = browserState.genomicStart || 0;
            const tipData = JSON.stringify({
                geneName: g.name || g.id,
                exonNumber: exonNumberOf(ex),
                totalExons: ordered.length,
                transcriptId: ex.Parent || 'N/A',
                isCDS: inCDS(ex),
                strand: g.strandSymbol,
                start: g0 + ex.start,
                end: g0 + ex.end,
                length: ex.end - ex.start + 1
            });
            const x1 = Math.max(0, (ex.start - viewStart) / bpPerPx);
            const x2 = Math.min(svgWidth, (ex.end - viewStart) / bpPerPx);
            if (x2 <= x1) return;
            // whole exon as UTR height first, then the coding part thicker
            svg.appendChild(createSVGElement('rect', {
                x: x1, y: cy - utrH / 2, width: Math.max(2, x2 - x1), height: utrH,
                fill: '#3b82f6', stroke: '#2563eb', 'stroke-width': 1, rx: 2,
                class: 'exon-element utr-element', 'data-exon-info': tipData
            }));
            myCDS.forEach(c => {
                const s = Math.max(c.start, ex.start), e = Math.min(c.end, ex.end);
                if (e < s) return;
                const cx1 = Math.max(0, (s - viewStart) / bpPerPx);
                const cx2 = Math.min(svgWidth, (e - viewStart) / bpPerPx);
                if (cx2 <= cx1) return;
                svg.appendChild(createSVGElement('rect', {
                    x: cx1, y: cy - exonH / 2, width: Math.max(2, cx2 - cx1), height: exonH,
                    fill: '#3b82f6', stroke: '#2563eb', 'stroke-width': 1, rx: 2,
                    class: 'exon-element cds-element', 'data-exon-info': tipData
                }));
            });

        });

        // Name anchored to the gene's left edge, but flipped to right-aligned
        // when it would overflow the panel, so it is always fully readable.
        const approxW = caption.length * 5.2;          // ~5.2 px/char at 9 px
        const leftX = Math.max(2, gx1);
        const overflows = leftX + approxW > svgWidth - 4;
        const t = createSVGElement('text', {
            x: overflows ? svgWidth - 4 : leftX + 2,
            y: labelBaseline, fill: '#475569',
            'font-size': '9', 'font-family': 'sans-serif',
            'text-anchor': overflows ? 'end' : 'start'
        });
        t.textContent = caption;
        svg.appendChild(t);
    });

    if (genes.length > shown.length) {
        const more = createSVGElement('text', {
            x: 10, y: y + h - 4, fill: '#64748b', 'font-size': '9',
            'font-family': 'sans-serif'
        });
        more.textContent = `+${genes.length - shown.length} more gene(s) in this region`;
        svg.appendChild(more);
    }
}


function renderGeneTrack(svg, y, svgWidth, bpPerPx, trackHeight) {
    const { exons, cds, geneStart, sequence, viewStart, viewEnd, geneStrand, geneInfo } = browserState;
    // renderSVG already computed this to lay out the tracks below; take it
    // rather than repeating the lane packing.
    const h = trackHeight !== undefined ? trackHeight : geneTrackHeight(svgWidth, bpPerPx);

    // Track Background
    const trackBg = createSVGElement('rect', { x: 0, y, width: svgWidth, height: h, fill: '#f8fafc', stroke: '#e2e8f0', 'stroke-width': 1 });
    svg.appendChild(trackBg);

    // A window with no exons (an intergenic locus) has no gene structure to
    // draw, so the track is a plain line named after what it is.
    const noStructure = !(exons && exons.length > 0);
    const label = createSVGElement('text', { x: 10, y: y + 18, fill: '#475569', 'font-size': '12', 'font-weight': '700', 'font-family': 'sans-serif' });
    // A located window can hold genes on both strands, so a single "Forward >"
    // heading would be wrong there; each gene row carries its own strand.
    const geneRows = Array.isArray(browserState.genes) ? browserState.genes.length : 0;
    label.textContent = noStructure
        ? 'Submitted sequence'
        : (geneRows
            ? 'Ensembl'
            : `Gene Structure (${geneStrand === '+' ? 'Forward >' : '< Reverse'})`);
    svg.appendChild(label);

    const centerY = y + h / 2;
    const intronHeight = 3; // Thicker intron line for visibility

    // Pasted / NCBI sequence: one plain line across the whole sequence.
    if (noStructure) {
        const x1 = Math.max(0, (0 - viewStart) / bpPerPx);
        const x2 = Math.min(svgWidth, ((sequence ? sequence.length : 0) - viewStart) / bpPerPx);
        if (x2 > 0 && x1 < svgWidth) {
            svg.appendChild(createSVGElement('line', {
                x1: x1, y1: centerY, x2: x2, y2: centerY,
                stroke: '#2563eb', 'stroke-width': 4, 'stroke-linecap': 'round'
            }));
        }
        return;
    }

    // A located submitted sequence can span SEVERAL genes, and they may
    // overlap or sit on opposite strands. Draw one row per gene, using each
    // gene's own span and strand, the way UCSC does. The single-gene path below
    // derives one span from the first to the last exon of everything it is
    // given, which across several genes draws a backbone over the intergenic
    // space between them, hides which gaps are real introns, and points every
    // chevron the same way.
    const multi = Array.isArray(browserState.genes) && browserState.genes.length > 0;
    if (multi) {
        // The host gene's features classify guides and live in `exons`/`cds`;
        // the neighbours' live in `otherExons`/`otherCDS`. Both are drawn.
        renderMultiGeneRows(svg, y, h, svgWidth, bpPerPx, centerY, {
            exons: [...(browserState.exons || []), ...(browserState.otherExons || [])],
            cds: [...(browserState.cds || []), ...(browserState.otherCDS || [])]
        });
        return;
    }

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


function renderGuideTrack(svg, y, strand, width, bpPerPx, trackH) {
    const { guides, viewStart, viewEnd } = browserState;
    const h = trackH !== undefined ? trackH
                                   : guideTrackHeight(guideRowsNeeded(strand, width, bpPerPx));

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
            // The drawn width, not the true span: see guideRowsNeeded().
            const w = Math.max(3, config.spacerLen / bpPerPx)
                    + Math.max(3, config.pamLen / bpPerPx);

            visibleGuides.push({
                guide,
                globalIdx,
                x,
                w,
                row: 0
            });
        }
    });

    // Stacking algorithm. Guides are stacked in genomic order, which is what
    // the sliding prune below assumes and what guideRowsNeeded() reserves
    // height for; stacking in table order inflated the lane count and made it
    // depend on the chosen sort.
    visibleGuides.sort((a, b) => a.x - b.x);
    const MAX_ROWS = GUIDE_MAX_ROWS;
    const ROW_HEIGHT = GUIDE_ROW_HEIGHT;
    const rowOccupancy = Array(MAX_ROWS).fill(null).map(() => []);

    visibleGuides.forEach(vg => {
        // Guides that fit nowhere go in the LAST row, not the first. Defaulting
        // to row 0 piled them on top of the sparsest row, which read as a
        // drawing fault scattered through the stack; at the bottom the same
        // guides read as density, which is what they are. Overlap here is real:
        // on TP53, 63 of 165 adjacent guides are closer together than one guide
        // is long, because TAM sites cluster.
        let assignedRow = MAX_ROWS - 1;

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
        
        // Still needed below, for the guide-info payload the browser attaches to
        // each feature. Do not remove it again: dropping this line while removing
        // the colour logic threw "eff is not defined" on every draw and left the
        // browser unable to render or navigate.
        const eff = guide.efficiency !== undefined ? parseFloat(guide.efficiency) : 0;

        // Guides are drawn in one colour. They used to be coloured by predicted
        // efficiency on the same absolute 40/60 thresholds as the table, which in
        // practice made every guide red because no guide scores above 40. The
        // thresholds are gone, so red is now simply the guide colour and carries
        // no claim about activity. Do not reintroduce score-based colouring: the
        // responses to R1 Q7 and R2 Q3 state that colour is no longer used for
        // the score, and a reviewer can open the browser.
        let fillColor = '#ef4444';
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
            efficiency: fmtScore(guide.efficiency),
            cnnEfficiency: fmtScore(guide.cnnEfficiency),
            rnnEfficiency: fmtScore(guide.rnnEfficiency),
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
    // Everything below is computed in the tooltip's own layout coordinates.
    // The page is scaled with CSS `zoom`, so a position:fixed element renders
    // its left/top multiplied by that scale, while e.clientX/innerWidth are
    // viewport-space. Dividing both by the scale puts them in one space, so the
    // tooltip lands at the cursor and the edge-flip triggers at the real edge.
    const scale = uiScale();
    const rect = tooltip.getBoundingClientRect();
    const tipW = rect.width / scale;
    const tipH = rect.height / scale;
    const viewportWidth = window.innerWidth / scale;
    const viewportHeight = window.innerHeight / scale;
    const cursorX = e.clientX / scale;
    const cursorY = e.clientY / scale;
    const offset = 15; // Distance from cursor

    // Default: Right-Bottom
    let left = cursorX + offset;
    let top = cursorY + offset;

    // Horizontal: Flip to left if overflowing right
    if (left + tipW > viewportWidth - 10) {
        left = cursorX - tipW - offset;
    }

    // Vertical: Flip to top if overflowing bottom
    if (top + tipH > viewportHeight - 10) {
        top = cursorY - tipH - offset;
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


// adjustZoom() function removed - obsolete (zoom buttons removed, used deleted updateZoom())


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
        'TAM',          // TnpB uses a transposon-associated motif, not a PAM 
        'Position', 
        'Strand', 
        'GC%', 
        'CNN score',
        'RNN score',
        'Mean score', 
        'MM0', 
        'MM1', 
        'MM2', 
        'MM3', 
        'MM4', 
        'MM5', 
        'Region', 
        'Exon ID',
        'Issues'
    ];

    let csv = headers.join(',') + '\n';

    guidesToExport.forEach((guide, idx) => {
        // null = off-targets not analysed for this guide: export NA, never 0
        const mm = guide.offTargetCounts || {0: 'NA', 1: 'NA', 2: 'NA', 3: 'NA', 4: 'NA', 5: 'NA'};
        const eff = fmtScore(guide.efficiency, 2);
        const cnnEff = fmtScore(guide.cnnEfficiency, 2);
        const rnnEff = fmtScore(guide.rnnEfficiency, 2);
        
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
            mm[0] ?? 0,
            mm[1] ?? 0,
            mm[2] ?? 0,
            mm[3] ?? 0,
            mm[4] ?? 'NA',
            mm[5] ?? 'NA',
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
        const eff = fmtScore(guide.efficiency, 2);
        const header = `>rank_${idx + 1}_efficiency_${eff} pos:${guide.genomicPosition} strand:${guide.strand} region:${guide.regionType}`;
        // Each guide is written 5'->3' in its own orientation, so a '-' guide is
        // the reverse complement of the forward sequence at pos: that is the
        // sequence you would order as an oligo. Same convention as CHOPCHOP and
        // CRISPOR, whose own output was checked against this (33 of their 47
        // guides are guide-oriented, like ours), and the same pairing of a
        // forward-strand coordinate with a guide-oriented sequence.
        const seq = guide.strand === '+' ? (guide.spacer + guide.pam) : (guide.pam + guide.spacer);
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
        case 'efficiency': {
            // Custom Sort: Exons first, then by Efficiency.
            //
            // With no efficiency model installed every guide's efficiency is
            // null, so that second comparison returns 0 for every pair and the
            // ranking collapses to whatever order the guides arrived in. Rank
            // by specificity instead: fewest off-target sites first, which is
            // a real property we always have. Guides whose off-targets were
            // never searched sort last rather than appearing to have none.
            const scored = sorted.some(g => g.efficiency !== null && g.efficiency !== undefined);
            const offTargetTotal = g => (g.offTargetsAnalyzed === false || !g.offTargetCounts)
                ? Number.POSITIVE_INFINITY
                : Object.values(g.offTargetCounts).reduce((x, y) => x + Number(y || 0), 0);
            sorted.sort((a, b) => {
                const isExonA = a.regionType === 'Exon' || a.regionType === 'CDS';
                const isExonB = b.regionType === 'Exon' || b.regionType === 'CDS';

                if (isExonA && !isExonB) return -1;
                if (!isExonA && isExonB) return 1;

                if (scored) return (b.efficiency || 0) - (a.efficiency || 0);

                const d = offTargetTotal(a) - offTargetTotal(b);
                return d !== 0 ? d : (a.genomicPosition || 0) - (b.genomicPosition || 0);
            });
            break;
        }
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
/**
 * Which browser renderer the current state belongs to.
 *
 * Kept separate from the listener so it can be exercised directly. A resize on
 * the PRIMER page used to call renderSVG(), the results renderer, which redrew
 * that page's SVG from a state holding no exons and no guides - so the primer
 * browser turned into an empty track labelled "Submitted sequence" with a bare
 * line. Returning to a backgrounded tab whose window had changed size is enough
 * to fire resize, which is why it appeared after leaving the page a while.
 */
function currentBrowserRenderer() {
    if (!browserState || !browserState.svg || !browserState.sequence) return 'none';
    return browserState.mode === 'primer' ? 'primer' : 'results';
}

window.addEventListener('resize', () => {
    const which = currentBrowserRenderer();
    if (which === 'primer') renderPrimerView();
    else if (which === 'results') renderSVG();
});

// Enter key triggers search
// Guarded: #geneInput only exists on the tool page. Unguarded, this threw a
// TypeError while the script was still loading on the primer / off-target page,
// which silently abandoned every top-level statement below it - the modal
// handler and, worse, the renderSVG override that keeps that page's browser
// pointed at renderPrimerView. The results renderer then drew its empty
// "Submitted sequence" track over the primer view and died on guides.filter.
const geneInputEl = document.getElementById('geneInput');
if (geneInputEl) {
    geneInputEl.addEventListener('keypress', e => {
        if (e.key === 'Enter') searchGene();
    });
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

    const seqResponse = genomeConfig.local_only
        ? await fetchLocalSequence(chr, sequenceStart, sequenceEnd)
        : await ensemblFetch(regionURL);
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
        const transcriptResponse = await ensemblFetch(`${apiBase}/overlap/id/${cdsData.transcriptId}?species=${GENOME_CONFIG[currentGenome].ensembl};feature=exon;content-type=application/json`);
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
    let guides = findAllGuides(sequence, relativeCDS.length > 0 ? relativeCDS : [], exons, sequenceStart, currentProtein, geneStrandSymbol, null, currentSpacerLen);

    // Assign IDs locally
    if (guides.length > 0) {
        guides.forEach((g, i) => g.id = `guide_${i}`);
    }

    // 6b. Every gene overlapping this gene's span, so the browser shows the
    // locus the same way a submitted sequence does - overlapping genes and
    // both strands visible - instead of the searched gene alone.
    // DISPLAY ONLY: `guides`, the region labels, the ranking and the CSV are
    // still decided by the searched gene's own exons above, which is why the
    // three input modes return identical results. Fail-silent: on any error
    // the browser falls back to drawing just this gene.
    // The searched gene's own features carry no `gene` field (getExons /
    // getCDS are called per gene, so it was never needed). The packed-row
    // renderer groups features BY GENE, so without it they belong to no row and
    // the searched gene's exons are not drawn at all.
    exons = exons.map(e => ({ ...e, gene: geneInfo.id }));
    const relativeCDSTagged = relativeCDS.map(c => ({ ...c, gene: geneInfo.id }));

    let regionGenes = null, regionExons = [], regionCDS = [];
    try {
        const near = await getRegionAnnotation(geneInfo.chromosome, sequenceStart, sequenceEnd);
        if (near.annotated && near.genes.length) {
            const rel = r => ({ ...r, start: r.start - sequenceStart, end: r.end - sequenceStart });
            regionGenes = near.genes.map(g => ({
                ...rel(g), strandSymbol: g.strand === 1 ? '+' : '-' }));
            // The searched gene's own exons are already in `exons`; these are
            // the others', needed only for drawing.
            regionExons = clipFeaturesToWindow(
                near.exons.filter(e => e.gene !== geneInfo.id).map(rel), sequence.length);
            regionCDS = clipFeaturesToWindow(
                near.cds.filter(c => c.gene !== geneInfo.id).map(rel), sequence.length);
        }
    } catch (err) {
        console.warn('Region gene lookup skipped:', err);
    }

    const alignedGeneInfo = { ...geneInfo, start: 0, end: sequence.length - 1, genomicStart: sequenceStart, genomicEnd: sequenceEnd, transcriptId: transcriptId };

    return {
        geneInfo: alignedGeneInfo,
        guides: guides,
        exons: exons,
        cds: relativeCDSTagged,
        otherExons: regionExons,
        otherCDS: regionCDS,
        sequence: sequence,
        browserState: {
            transcriptId: transcriptId,
            genomicStart: sequenceStart,
            // Drawn as packed rows, the same as a submitted sequence, so the
            // locus looks the same whichever way it was reached.
            genes: regionGenes
        }
    };
}

/**
 * Hand a finished guide set to the backend and start polling.
 * Extracted so the refusal panel's buttons can resume a job that was paused
 * before any analysis was started.
 */
async function submitResultsForAnalysis(jobId, params, results) {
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
    pollJobStatus(jobId);
}


/**
 * Shown when a submitted sequence cannot be placed at exactly one locus.
 *
 * Three states, and none of them invents genomic context:
 *   ambiguous        - the sequence really does occur at two or more places;
 *                      the user picks which one they mean
 *   not_found        - it is not in this assembly at all
 *   too_repetitive / unmappable_query - it cannot be placed reliably
 *
 * In every case the job STOPS - no guides are designed. A cDNA, a synthetic
 * construct or a sequence from another cultivar will never match genomic DNA
 * exactly, and designing guides we cannot place was judged more misleading
 * than useful.
 */
function showLocateGate(jobId, params, info) {
    window.__gateJob = { jobId, params, info };   // keep THIS result, not the global
    const panel = document.getElementById('locateGate');
    const dash = document.getElementById('jobDashboard');
    if (dash) dash.style.display = 'none';
    if (!panel) {                         // never strand the user on a blank page
        showJobError(jobId, 'This sequence was not found in the selected genome.');
        return;
    }

    // the short common name ("Rice", "Human"), not the long dropdown label
    const genomeName = (GENOME_SPECIES[params.genome] || [])[0]
                       || (GENOME_CONFIG[params.genome] || {}).name || params.genome;
    const esc = s => String(s == null ? '' : s)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

    let title, body, choices = '';

    if (info.ambiguous && (info.primaries || []).length > 1) {
        title = 'Found at more than one locus';
        body = `${info.primaries.length} matches in <strong>${esc(genomeName)}</strong>. Choose one:`;
        choices = '<div style="display:flex;flex-direction:column;gap:0.5rem;margin:1rem 0;">'
            + info.primaries.map((h, i) =>
                `<button class="btn btn-secondary" onclick="resumeJobAtLocus(${i})">`
                + `${esc(h.chrom)}:${Number(h.start).toLocaleString()}-`
                + `${Number(h.end).toLocaleString()} (${esc(h.strand)} strand)</button>`).join('')
            + '</div>';
    } else if (info.status === 'too_short') {
        // Saying "not found" here would be untrue: a very short sequence is
        // usually present many times over, and below 19 bp the packed search
        // cannot look for it reliably at every byte alignment.
        title = 'Sequence too short';
        body = '';
    } else if (info.status === 'not_found') {
        title = 'Sequence not found';
        body = `Not present in <strong>${esc(genomeName)}</strong>.`;
    } else {
        title = 'Sequence could not be placed';
        body = `Not located in <strong>${esc(genomeName)}</strong>.`;
    }

    panel.innerHTML =
        `<div class="results-section" style="padding:1.5rem;">
           <h2 style="margin-top:0;">${esc(title)}</h2>
           ${body ? `<p>${body}</p>` : ''}
           ${choices}
         </div>`;
    panel.style.display = 'block';
}


/** Picker button: run the job against the locus the user chose. */
function resumeJobAtLocus(index) {
    // the panel's own result, so a later locate cannot change what the
    // buttons refer to
    const info = (window.__gateJob && window.__gateJob.info) || window.locateResult || {};
    const hit = (info.primaries || [])[index];
    if (!hit) return;
    window.locateOverride = { hit: hit };
    continueGatedJob();
}



async function continueGatedJob() {
    const g = window.__gateJob;
    if (!g) return;
    const panel = document.getElementById('locateGate');
    if (panel) panel.style.display = 'none';
    const dash = document.getElementById('jobDashboard');
    if (dash) dash.style.display = '';
    try {
        // Rejoin the queue. executeJobLocally released the fetch slot when it
        // put up this panel - correct, so an undecided user does not block
        // everyone - but that means resuming is new work and has to wait its
        // turn like any other job, instead of jumping the line.
        await waitForFetchSlot(g.jobId);
        const results = await executeSequenceSearch(
            g.params.sequence, g.params.sequenceName, g.params.genome, g.params.protein);
        if (results && results.__locateGate) {      // should not happen; do not loop
            showJobError(g.jobId, 'This sequence could not be placed in the selected genome.');
            return;
        }
        await submitResultsForAnalysis(g.jobId, g.params, results);
    } catch (err) {
        console.error('Could not continue job after the locate gate:', err);
        showJobError(g.jobId, `Execution failed: ${err.message}`);
    } finally {
        releaseFetchSlot(g.jobId);
    }
}


/**
 * Try to place a submitted sequence in the selected genome.
 *
 * Exact matches only (N is a wildcard), the same rule CRISPR-P 2.0 uses, and
 * like CRISPR-P the job STOPS on a miss - no guides are designed for a sequence
 * we cannot place. That means mRNA/cDNA accessions never match, since their
 * introns are spliced out.
 *
 * Returns the server's whole answer, or null if the request itself failed. The
 * caller decides: a single primary locus is used, anything else (not found,
 * repetitive, invalid, or two genuinely different loci) goes to the panel.
 * Alternate scaffolds do not count as a second locus - they are the same locus
 * written twice.
 *
 * The server caches the answer on the job, so reloading a page whose job is
 * still pending does not repeat the genome scan.
 */
async function locateSubmittedSequence(sequence, genome) {
    try {
        const response = await fetch('/api/locate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ genome: genome, sequence: sequence,
                                   jobId: currentJobId || undefined })
        });
        if (!response.ok) return null;
        const data = await response.json();
        window.locateResult = data;            // for the banner and the picker
        return data;
    } catch (err) {
        console.warn('Sequence location failed:', err);
        return null;
    }
}

async function executeSequenceSearch(sequence, name, genome, protein) {
    currentGenome = genome;
    currentProtein = protein;

    // A locus chosen from the two-locus picker arrives here as
    // window.locateOverride.
    const override = window.locateOverride;
    window.locateOverride = null;

    if (override && override.hit) {
        return await executeLocatedSequenceSearch(sequence, name, genome, protein, override.hit);
    }

    // A submitted sequence must be found in the selected genome. If it cannot
    // be placed, the job stops with a "not found" message and no guides are
    // reported - designing on a sequence we cannot locate is what made every
    // paste-mode guide read "Intron". __locateGate tells executeJobLocally to
    // show that message instead of starting the analysis.
    // The gate is handed THIS call's result, not window.locateResult: if the
    // request itself failed, that global still holds the previous answer and
    // the panel would describe the wrong sequence.
    const info = await locateSubmittedSequence(sequence, genome);
    if (info && info.status === 'found' && !info.ambiguous && info.chosen) {
        return await executeLocatedSequenceSearch(sequence, name, genome, protein, info.chosen);
    }
    return { __locateGate: info || { status: 'not_found' } };
}


/**
 * A submitted sequence that WAS located: run it through the gene-mode pipeline.
 *
 * The one transformation that makes this possible: if the sequence matched the
 * genome's minus strand, the paste is the reverse complement of the genomic
 * sequence, so it is flipped to genome-forward orientation first. Everything
 * downstream - findAllGuides, the relative-coordinate exon maths, the browser,
 * the BED export - already assumes genome-forward input, exactly as gene mode
 * supplies it (gene mode fetches /sequence/region/...:1 regardless of which
 * strand the gene is on). Flipping here therefore makes a located paste behave
 * identically to a gene lookup, instead of needing every guide's coordinates
 * projected individually.
 */
async function executeLocatedSequenceSearch(sequence, name, genome, protein, hit) {
    const flipped = hit.strand === '-';
    const forward = flipped ? reverseComplement(sequence.toUpperCase()) : sequence.toUpperCase();
    const sequenceStart = hit.start;          // 1-based genomic, as gene mode uses
    const sequenceEnd = hit.end;

    const ann = await getRegionAnnotation(hit.chrom, sequenceStart, sequenceEnd);

    // Same conversion gene mode performs: annotation arrives in genomic
    // coordinates, findAllGuides works in offsets from the window's start.
    const toRelative = r => ({ ...r, start: r.start - sequenceStart, end: r.end - sequenceStart });
    const windowLength = forward.length;
    let relExons = clipFeaturesToWindow(ann.exons.map(toRelative), windowLength);
    let relCDS = clipFeaturesToWindow(ann.cds.map(toRelative), windowLength);
    // null, not [], when annotation could not be fetched: an empty array means
    // "no genes here" and would wrongly label every guide Intergenic.
    const relGeneSpans = ann.annotated ? ann.genes.map(toRelative) : null;

    // Which gene the window sits in, for the sense/antisense column and so the
    // header can name it. Largest overlap wins; ties are not possible here.
    const overlap = g => Math.min(g.end, sequenceEnd) - Math.max(g.start, sequenceStart);
    const host = ann.genes.filter(g => overlap(g) > 0)
                          .sort((a, b) => overlap(b) - overlap(a))[0] || null;
    const geneStrandSymbol = host ? (host.strand === 1 ? '+' : '-') : (flipped ? '-' : '+');

    // Alternate scaffolds are the same locus written twice, so they are
    // reported as a footnote rather than offered as a choice.
    const altCount = ((window.locateResult || {}).alts || []).length;

    const label = name || 'Submitted sequence';
    const geneInfo = {
        symbol: label,
        id: host ? host.id : 'located_sequence',
        displayLabel: host ? `${label} (${host.name || host.id})` : label,
        assembly_name: genome,
        start: 0,
        end: forward.length - 1,
        genomicStart: sequenceStart,
        genomicEnd: sequenceEnd,
        strand: geneStrandSymbol === '+' ? 1 : -1,
        seq_region_name: hit.chrom,
        chromosome: hit.chrom,
        locatedHit: hit,
        locatedFlipped: flipped,
        annotated: ann.annotated,
        hostGene: host,
        description: `Submitted sequence located at ${hit.chrom}:`
            + `${sequenceStart.toLocaleString()}-${sequenceEnd.toLocaleString()}`
            + ` (${hit.strand} strand`
            + (flipped ? ', shown in genome orientation' : '') + ')'
            + (host ? ` in ${host.name || host.id}` : ' — no annotated gene here')
            + (altCount ? ` · also on ${altCount} alternate scaffold`
                          + (altCount > 1 ? 's' : '') : '')
            + (ann.annotated ? '' : ' — no annotation available for this region')
    };

    // CLASSIFICATION USES THE HOST GENE ONLY, which is what makes the three
    // input modes agree: gene mode can only ever see the gene that was
    // searched, so letting a neighbouring gene's - or a pseudogene's - exon
    // decide the label made the same guide come out Intron in gene mode and
    // Exon/UTR here. Other genes are kept for DRAWING, below; they never
    // change a reported value.
    const hostExons = host ? relExons.filter(e => e.gene === host.id) : relExons;
    const hostCDS = host ? relCDS.filter(c => c.gene === host.id) : relCDS;
    const otherExons = host ? relExons.filter(e => e.gene !== host.id) : [];
    const otherCDS = host ? relCDS.filter(c => c.gene !== host.id) : [];

    const guides = findAllGuides(forward, hostCDS, hostExons, sequenceStart,
                                 currentProtein, geneStrandSymbol, relGeneSpans,
                                 currentSpacerLen);
    guides.forEach((g, i) => g.id = `guide_${i}`);

    return {
        geneInfo: geneInfo,
        guides: guides,
        exons: hostExons,
        cds: hostCDS,
        // Neighbouring genes' features: drawn in the browser, never used to
        // classify a guide.
        otherExons: otherExons,
        otherCDS: otherCDS,
        sequence: forward,
        browserState: {
            transcriptId: host ? (ann.transcriptOfGene[host.id] || {}).tid || null : null,
            genomicStart: sequenceStart,
            // EVERY gene overlapping the window, drawn as packed rows: a
            // submitted sequence asks "what is at this locus", so the answer is
            // what is there. Gene mode asks about one named gene and shows only
            // that gene - a deliberate difference of input, not an
            // inconsistency; the guides, positions and labels are identical
            // either way (see H_three_mode_comparison.csv).
            genes: ann.annotated ? ann.genes.map(g => ({
                ...toRelative(g),
                strandSymbol: g.strand === 1 ? '+' : '-'
            })) : null
        }
    };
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
        mode: 'primer',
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

    const width = svgLayoutWidth(svg);
    const height = 350;

    // Safety check for zero width
    if (width === 0) {
        console.warn('SVG has zero width, deferring render');
        requestAnimationFrame(() => renderPrimerView());
        return;
    }

    // Same contract as renderSVG, which has always set this. Without a viewBox
    // the drawing coordinates are absolute, so whenever the element's rendered
    // width differs from `width` the picture is CUT rather than scaled. On
    // screen the two always agree, so nothing showed; in print the stylesheet
    // forces `width: 100%; height: auto` onto a 1000px canvas, and the browser
    // graphic lost everything past the sheet. With the viewBox the same
    // override scales the whole picture, exactly as on the results page.
    // Screen rendering is unchanged: viewBox and element are the same ratio.
    svg.setAttribute('viewBox', `0 0 ${Math.max(1, Math.round(width))} ${height}`);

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

    // Directionality indicators based on strand
    const guideStrandRaw = browserState.guideStrand || '+';
    const isReverseStrand = guideStrandRaw === '-' || guideStrandRaw === '-1' ||
                            guideStrandRaw === -1 || guideStrandRaw === 'minus' ||
                            String(guideStrandRaw).trim() === '-';
    
    // seqY+25, not seqY+43: the bars occupy seqY+28..48 and the letters use
    // seqY+43, so these labels were being drawn on top of the sequence itself.
    // Same spacing as the main browser's sequence track.
    const leftLabel = createSVGElement('text', { x: 10, y: seqY + 25, fill: '#64748b', 'font-size': '10', 'font-weight': '800' });
    leftLabel.textContent = isReverseStrand ? "3'" : "5'";
    svg.appendChild(leftLabel);

    const rightLabel = createSVGElement('text', { x: width - 10, y: seqY + 25, fill: '#64748b', 'font-size': '10', 'font-weight': '800', 'text-anchor': 'end' });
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
                    y: seqY + 43,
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
                    x: baseX, y: seqY + 28,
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

// ---------------------------------------------------------------------------
// PRINT CANVAS
// The print stylesheet lays the page out on a canvas `--print-canvas` wide so
// that a printout keeps the screen's proportions - see the "PRINT CANVAS - rev
// 3" note in style.css for why that is the only way to scale text and vector
// graphics by the same factor on paper. The screen's layout width depends on
// the window, so it is measured here from the live document rather than
// assumed; the stylesheet falls back to 1800px if this never runs.
//
// getBoundingClientRect is scaled by `zoom`, so dividing by uiScale() yields
// the CSS layout width - the same measure svgLayoutWidth() uses, which is what
// makes the SVG line up with the rest of the page.
// ---------------------------------------------------------------------------
(function setupPrintCanvas() {
    if (typeof document === 'undefined' || !document.documentElement) return;
    const apply = () => {
        try {
            const scale = (typeof uiScale === 'function' ? uiScale() : 1) || 1;
            const w = Math.round(
                document.documentElement.getBoundingClientRect().width / scale);
            if (w > 0) {
                document.documentElement.style.setProperty('--print-canvas', w + 'px');
            }
        } catch (e) {
            /* the stylesheet's 1800px fallback covers this */
        }
    };
    window.addEventListener('beforeprint', apply);
    // Some engines fire only a print media-query change, not beforeprint.
    if (window.matchMedia) {
        const mq = window.matchMedia('print');
        if (mq && mq.addEventListener) {
            mq.addEventListener('change', (e) => { if (e.matches) apply(); });
        }
    }
    apply();   // set it once up front too, in case neither event arrives
})();
