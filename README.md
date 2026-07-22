# T-GUIDE

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.21487017.svg)](https://doi.org/10.5281/zenodo.21487017)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**A web server for guide RNA design and specificity analysis in TnpB-based genome editing.**

🌐 **Live server:** https://tguide.abrl.in/

T-GUIDE is a bioinformatics web tool that helps researchers design guide RNAs
for **TnpB**, a compact RNA-guided nuclease of the IS200/IS605 family. From a
gene name, an NCBI accession, or a pasted sequence, T-GUIDE:

1. **Finds candidate guides** (protospacers) adjacent to a chosen TnpB TAM motif,
   and classifies each as **Exon / UTR / Intron**.
2. **Predicts editing efficiency** for every guide using the deep-learning
   **TEEP** model (CNN + RNN ensemble; see *Third-party model & citation* below).
3. **Runs genome-wide off-target analysis** with **Cas-OFFinder** (up to 3 mismatches).
4. **Designs validation PCR primers** flanking each target site with **Primer3**.
5. Returns a **ranked, filterable guide table** with efficiency, off-target counts,
   GC%, and genomic region, plus **UCSC Genome Browser** export.

---

## Key features

- **33 genomes** spanning vertebrates, invertebrates, plants, fungi, oomycetes, and bacteria.
- **51 TnpB orthologs** covering 18 unique TAM specificities.
- Three input modes: **gene symbol**, **NCBI accession**, or **pasted sequence** (FASTA/plain).
- Genome-wide **off-target** search and per-guide **primer** design in one place.
- **UCSC Genome Browser** custom-track integration.

---

## Repository layout

```
backend.py            Flask backend — all API routes, job queue, primer design
config.py             Genomes, ports, Cas-OFFinder path, compute settings
ucsc_map.py           UCSC chromAlias translation layer
gunicorn_config.py    Production server config (Gunicorn)
home.html tool.html   Frontend pages (home, tool, genes, docs, team)
genes.html docs.html team.html
static/               CSS, JS, images, and per-genome gene lists
ml/                   real_model_wrapper.py + mock_model.py (TEEP is fetched separately)
scripts/              Genome / gene / model download & preparation scripts
data/                 Genome metadata and TnpB ortholog tables (CSV)
docs/                 Setup guide, API reference, workflow diagram
deployment/           systemd + reverse-proxy reference configs
requirements.txt      Python dependencies
```

> **Not included in this repo (fetched during setup):** genome `.2bit` files
> (`genomes/`, ~20 GB) and the third-party TEEP model (`ml/uzh-dqbm-cmi_TnpB/`).
> See [docs/INSTALL.md](docs/INSTALL.md).

---

## Quick start (local)

```bash
# 1. Get the code
git clone https://github.com/akashmhosamani/T-GUIDE.git
cd T-GUIDE

# 2. Create the environment
python3 -m venv env
source env/bin/activate
pip install -r requirements.txt

# 3. Install Cas-OFFinder (off-target search) — via conda or from source
#    https://github.com/snugel/cas-offinder
conda install -c bioconda cas-offinder     # one option

# 4. Download genome .2bit files (choose the genomes you need)
python scripts/download_genomes_2bit.py

# 5. Install the TEEP efficiency model (see license note below)
bash scripts/download_teep_model.sh

# 6. Run the server
gunicorn -c gunicorn_config.py backend:app
#   → open http://localhost:5010/
```

Full step-by-step instructions, including test data, are in
[docs/INSTALL.md](docs/INSTALL.md).

---

## Third-party model & citation

T-GUIDE **uses but does not include** the **TEEP** efficiency-prediction model
developed by the University of Zurich (`uzh-dqbm-cmi/Tnpb`). TEEP is distributed
under its own **non-commercial academic license**, so it is downloaded from the
original source at install time (`scripts/download_teep_model.sh`).

If you use T-GUIDE, please cite TEEP:

> Marquart, K.F. *et al.* Effective genome editing with an enhanced ISDra2 TnpB
> system and deep learning-predicted ωRNAs. *Nature Methods* 21, 2084–2093 (2024).
> https://doi.org/10.1038/s41592-024-02418-z

T-GUIDE also relies on **Cas-OFFinder** (Bae *et al.*, *Bioinformatics* 2014)
and **Primer3** (Untergasser *et al.*, *NAR* 2012).

---

## Citing T-GUIDE

If you use T-GUIDE, please cite the archived release:

> Hosamani, A. M., Molla, K. A., Sarika, Iquebal, M. A., & Angadi, U. B. (2026).
> *T-GUIDE: a web platform for TnpB guide RNA design, off-target analysis, and
> primer design.* Zenodo. https://doi.org/10.5281/zenodo.21487017

A journal citation will be added upon publication. Please also cite the TEEP model
(Nature Methods 2024) — see *Third-party model & citation* above.

---

## License

The original T-GUIDE code is released under the [MIT License](LICENSE).
The bundled third-party TEEP model is **not** MIT-licensed and remains under its
own non-commercial terms — see the LICENSE file and `docs/INSTALL.md`.

---

## Authors

Developed at the **ICAR-Indian Agricultural Statistics Research Institute
(ICAR-IASRI), New Delhi, India**, in collaboration with ICAR-NRRI, Cuttack.

- Akash M Hosamani (developer) · Kutubuddin Ali Molla · Sarika · M. A. Iquebal · Ulavappa Angadi
