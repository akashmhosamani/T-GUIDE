# Supported genomes

T-GUIDE ships with **no genome data**. Each assembly is downloaded on its own,
so you fetch only what you need. All 33 together are about **19 GB**; the
smallest are a few megabytes. One downloaded file is all a genome needs -
off-target search reads it directly.

Generated from `config.py` and `scripts/download_genomes_2bit.py`.

## Downloading a genome

Use the **download name** from the table below:

    python scripts/download_genomes_2bit.py human
    python scripts/download_genomes_2bit.py rice_japonica tomato      # several at once
    python scripts/download_genomes_2bit.py                           # everything (19 GB)

Files land in `genomes/`. The script fetches the FASTA from the Ensembl FTP
site and converts it with `faToTwoBit`, so you need `wget`, `curl`, `gunzip`
and `faToTwoBit` on your PATH:

    conda install -c bioconda ucsc-fatotwobit

Passing a name it does not recognise makes it print the full list of valid names.

## The 33 genomes

| Download name | Common name | Species | Assembly | Accession |
|---|---|---|---|---|
| `arabidopsis` | Arabidopsis | *Arabidopsis thaliana* | TAIR10 | GCA_000001735.1 |
| `aspergillus_nidulans` | Aspergillus nidulans | *Aspergillus nidulans* | ASM1142v1 | GCA_000011425.1 |
| `bacillus` | Bacillus subtilis | *Bacillus subtilis 168* | ASM904v1 | GCA_000009045.1 |
| `banana` | Banana | *Musa acuminata* | Musa_acuminata_v2 | GCA_904845865.1 |
| `barley` | Barley | *Hordeum vulgare* | MorexV3 | GCA_904849725.1 |
| `botrytis` | Botrytis cinerea | *Botrytis cinerea* | ASM14353v4 | GCA_000143535.4 |
| `celegans` | C. elegans | *Caenorhabditis elegans* | WBcel235/ce11 | GCA_000002985.3 |
| `candida` | Candida albicans | *Candida albicans* | ASM18296v3 | GCA_000182965.3 |
| `cassava` | Cassava | *Manihot esculenta* | M.esculenta_v8 | GCA_001659605.2 |
| `maize` | Corn/Maize | *Zea mays* | Zm-B73-NAM-5.0 | GCA_902167145.1 |
| `cow` | Cow | *Bos taurus* | ARS-UCD2.0 | GCA_002263795.4 |
| `drosophila` | Drosophila | *Drosophila melanogaster* | BDGP6 | GCA_000001215.4 |
| `ecoli` | E. coli K12 | ** | ? | ? |
| `field_mustard` | Field Mustard | *Brassica rapa* | Brapa_1.0 | GCA_000309985.1 |
| `fission_yeast` | Fission Yeast | *Schizosaccharomyces pombe* | ASM294v2 | GCA_000002945.2 |
| `fusarium` | Fusarium graminearum | *Fusarium graminearum* | GCA900044135v1 | GCA_900044135.1 |
| `foxtail` | Green Foxtail | *Setaria viridis* | Setaria_viridis_v2.0 | GCA_005286985.1 |
| `human` | Human | *Homo sapiens* | GRCh38 | GCA_000001405.29 |
| `mouse` | Mouse | *Mus musculus* | GRCm39 | GCA_000001635.9 |
| `mung_bean` | Mung Bean | *Vigna radiata* | Vradiata_ver6 | GCA_000741045.2 |
| `neurospora` | Neurospora crassa | *Neurospora crassa* | NC12 | GCA_000182925.2 |
| `pig` | Pig | *Sus scrofa) — Sscrofa11.1* | Sscrofa11.1 | GCA_000003025.6 |
| `potato` | Potato | *Solanum tuberosum* | SolTub_3.0 | GCA_000226075.1 |
| `potato_blight` | Potato Blight | *Phytophthora infestans* | ASM14294v1 | GCA_000142945.1 |
| `rat` | Rat | *Rattus norvegicus) — GRCr8* | GRCr8 | GCA_036323735.1 |
| `rice_blast` | Rice Blast Fungus | *Pyricularia oryzae* | MG8 | GCA_000002495.2 |
| `rice_indica` | Rice Indica | *Oryza sativa* | IRGSP-1.0 | GCA_001433935.1 |
| `rice_japonica` | Rice Japonica | *Oryza sativa* | IRGSP-1.0 | GCA_001433935.1 |
| `sorghum` | Sorghum | *Sorghum bicolor* | Sorghum_bicolor_NCBIv3 | GCA_000003195.3 |
| `tomato` | Tomato | *Solanum lycopersicum* | SL4.0 | GCA_000188115.5 |
| `wheat` | Wheat | *Triticum aestivum* | IWGSC | GCA_900519105.1 |
| `yeast` | Yeast | *Saccharomyces cerevisiae* | R64-1-1 | GCA_000146045.2 |
| `zebrafish` | Zebrafish | *Danio rerio* | GRCz11 | GCA_000002035.4 |

## Gene lookup names and browser links

| Download name | Ensembl species (gene lookup) | UCSC assembly (browser button) |
|---|---|---|
| `arabidopsis` | `arabidopsis_thaliana` | GCF_000001735.4 |
| `aspergillus_nidulans` | `aspergillus_nidulans` | - |
| `bacillus` | `bacillus_subtilis_subsp_subtilis_str_168_gca_000009045` | GCF_000009045.1 |
| `banana` | `musa_acuminata` | - |
| `barley` | `hordeum_vulgare` | GCF_904849725.1 |
| `botrytis` | `botrytis_cinerea` | GCF_000143535.2 |
| `celegans` | `caenorhabditis_elegans` | ce11 |
| `candida` | `candida_albicans` | - |
| `cassava` | `manihot_esculenta` | GCF_001659605.2 |
| `maize` | `zea_mays` | GCF_902167145.1 |
| `cow` | `bos_taurus` | bosTau9 |
| `drosophila` | `drosophila_melanogaster` | dm6 |
| `ecoli` | `escherichia_coli_str_k_12_substr_mg1655_gca_000005845` | GCF_000005845.2 |
| `field_mustard` | `brassica_rapa` | - |
| `fission_yeast` | `schizosaccharomyces_pombe` | GCF_000002945.2 |
| `fusarium` | `fusarium_graminearum` | - |
| `foxtail` | `setaria_viridis` | GCF_005286985.1 |
| `human` | `homo_sapiens` | hg38 |
| `mouse` | `mus_musculus` | mm39 |
| `mung_bean` | `vigna_radiata` | GCF_000741045.1 |
| `neurospora` | `neurospora_crassa` | GCF_000182925.2 |
| `pig` | `sus_scrofa` | susScr11 |
| `potato` | `solanum_tuberosum` | - |
| `potato_blight` | `phytophthora_infestans` | GCF_000142945.1 |
| `rat` | `rattus_norvegicus` | GCA_036323735.1 |
| `rice_blast` | `(local only)` | GCF_000002495.2 |
| `rice_indica` | `oryza_sativa_indica` | - |
| `rice_japonica` | `oryza_sativa` | GCF_001433935.1 |
| `sorghum` | `sorghum_bicolor` | GCF_000003195.3 |
| `tomato` | `solanum_lycopersicum_gca000188115v5cm` | GCA_000188115.5 |
| `wheat` | `triticum_aestivum` | GCA_900519105.1 |
| `yeast` | `saccharomyces_cerevisiae` | sacCer3 |
| `zebrafish` | `danio_rerio` | danRer11 |

Rice blast (MG8) has no Ensembl entry because Ensembl Fungi replaced that strain
with a different one; T-GUIDE serves its sequence and annotation from the local
2bit instead. A `-` in the UCSC column means no matching assembly is available
there, and the browser button is hidden for that genome.

## Genomes not on this list

Any assembly you have can be added - see *Adding your own genome* in the
[README](README.md). FASTA is accepted: drop it in `genomes/` and it is
converted on the next start. The 33 below are simply the ones the public
instance ships with.

## Gene autocomplete (optional)

The gene box offers suggestions from a CSV per genome in `static/downloads/`,
listed in `GENOME_CSV` in `static/js/gene_search.js`. These are **not
required**: typing a gene symbol or an Ensembl ID works without them, because
the lookup itself goes to the Ensembl REST API. They only fill the dropdown.

The format is described under *Gene autocomplete for a new genome* in the
[README](README.md). All 33 CSVs together come to about 84 MB and are not
included here.
