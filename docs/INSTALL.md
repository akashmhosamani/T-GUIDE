# T-GUIDE — Installation & Setup

This guide explains how to run T-GUIDE locally. The public server is at
https://tguide.abrl.in/ — installation is only needed to self-host or develop.

T-GUIDE is a Python/Flask application. Two large components are **not** shipped
in the repository and are fetched during setup:

| Component | Size | Why not in repo | How to get it |
|---|---|---|---|
| Genome `.2bit` files (`genomes/`) | ~20 GB | Too large for git | `scripts/download_genomes_2bit.py` |
| TEEP model (`ml/uzh-dqbm-cmi_TnpB/`) | ~17 MB | Non-commercial third-party license | `scripts/download_teep_model.sh` |

---

## 1. Requirements

- **Python 3.12** (3.10+ should work)
- **git**
- **Cas-OFFinder** (off-target search binary) — https://github.com/snugel/cas-offinder
- ~25 GB free disk if you download all genomes (far less for a few)
- Linux or macOS recommended (the production server runs on Linux)

## 2. Get the code and dependencies

```bash
git clone https://github.com/akashmhosamani/T-GUIDE.git
cd T-GUIDE

python3 -m venv env
source env/bin/activate
pip install --upgrade pip
pip install -r requirements.txt
```

## 3. Install Cas-OFFinder

Easiest via conda:

```bash
conda install -c bioconda cas-offinder
```

Or build from source per the Cas-OFFinder README. `config.py` auto-detects the
binary on your `PATH`, in a conda prefix, or in `env/bin/`.

## 4. Download genomes

```bash
python scripts/download_genomes_2bit.py        # follow the prompts / edit the list
```

Genomes are stored as UCSC `.2bit` files in `genomes/`. You only need the
genomes you intend to use. Very large genomes (wheat, barley) are processed in
per-chromosome chunks to keep memory use low — see `scripts/split_genome_chunks.py`.

## 5. Install the TEEP efficiency model

```bash
bash scripts/download_teep_model.sh
```

This clones the TEEP source from https://github.com/uzh-dqbm-cmi/Tnpb and tells
you how to place the pre-trained weights (hosted on Dropbox by the TEEP authors)
so the final layout is:

```
ml/uzh-dqbm-cmi_TnpB/output/CNN_v2/protospacer/train_val/run_0 .. run_4
ml/uzh-dqbm-cmi_TnpB/output/RNN_v2/protospacer/train_val/run_0 .. run_4
```

> **License:** TEEP is under a non-commercial academic license. By installing it
> you agree to those terms and to cite the TEEP paper (Nature Methods 2024,
> https://doi.org/10.1038/s41592-024-02418-z). If the model is absent, T-GUIDE
> falls back to `ml/mock_model.py` so the app still starts, but the efficiency
> scores are placeholders, not real predictions.

## 6. Run the server

Development:

```bash
python backend.py            # or:
gunicorn -c gunicorn_config.py backend:app
```

Then open **http://localhost:5010/**.

Production reference configs (systemd unit + reverse proxy) are in
`deployment/` for guidance; adapt paths to your own host.

## 7. Test that it works

1. Open the tool page, choose **Human (GRCh38)** and a TnpB ortholog.
2. Enter a gene symbol (e.g. `EMX1`) and submit.
3. You should get a ranked guide table with efficiency scores, off-target
   counts, and a "Design Primers" option.

A minimal scripted check is provided in `test_integration.py`:

```bash
python test_integration.py
```
