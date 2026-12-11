# T-GUIDE

A web tool for designing TnpB guide RNAs. You give it a gene, a pasted
sequence or an NCBI accession; it finds every TAM-flanked target on both
strands, predicts editing efficiency, searches the whole genome for
off-targets, designs validation primers, and draws the result on a gene
model you can read.

Live instance: **https://tguide.abrl.in**

This repository holds the application only. Genome assemblies, gene
catalogues and the efficiency model are downloaded separately, each with
one command, so the repository stays small and you install only what you
need. See [GENOMES.md](GENOMES.md) and [ml/README.md](ml/README.md).

It ships the tool interface only; `/` serves it directly.

There is **no analytics, tracking or telemetry** and no third-party requests.
The only services contacted are the ones the analysis needs: Ensembl and NCBI
for sequence and annotation, UCSC for chromosome-name tables.

## What it does

- **Three ways in.** A gene symbol or Ensembl ID, a pasted sequence, or an
  NCBI accession - optionally a slice of one, as `NC_029263.1:20379823-20385975`.
  All three converge on the same analysis, so the same locus gives the same guides.
- **Guide identification.** Scans both strands for a TAM followed by a
  spacer of 16-25 nt (20 by default), across 51 curated TnpB orthologues
  covering 18 distinct TAMs.
- **Efficiency prediction.** Reports the published TEEP CNN and RNN scores
  separately. Not our model - see [ml/README.md](ml/README.md).
- **Off-target search.** Cas-OFFinder against the whole assembly, up to 5
  mismatches, with hits grouped by where the mismatches fall: positions
  1-12 (the seed, no tolerance), 13-15 (partial), 16+ (little effect).
- **Primer design.** Primer3 pairs flanking each cut site, for amplicon
  validation.
- **Annotation in context.** Each guide is labelled exon, intron, UTR or
  intergenic against the real annotation, with a gene-model view and a
  link to the matching UCSC assembly where one exists.

## Platform

It is **not pure Python**. Everything except one component is, but the
off-target search is **Cas-OFFinder**, a C++ program that needs an OpenCL
runtime. That is the only non-Python piece, and the only reason the platform
matters.

| | |
|---|---|
| **Linux** | Fully supported, and the only platform we test on. |
| **macOS** | Expected to work: Cas-OFFinder and gunicorn both support it. Untested by us. |
| **Windows** | Not supported. Bioconda has no Windows build of Cas-OFFinder, and gunicorn's own metadata lists POSIX and macOS only. Run it inside WSL2 or a Linux container and treat it as Linux. |

If you only want to try the tool, Linux or macOS with conda is much the
shortest path.

## Requirements

- **Python 3.12** (3.10+ should work)
- **Cas-OFFinder 2.4.1**, which needs an OpenCL runtime
- `wget` and `curl`, for downloading genomes. `faToTwoBit` is optional -
  `fasta_to_2bit.py` replaces it.
- About 2 GB of disk for the application and virtual environment, plus
  whatever genomes you choose. One small genome is a few megabytes; all 33
  come to roughly 19 GB.
- Memory use scales with the assembly: a bacterial or fungal genome needs very
  little, while the largest plant and animal genomes need several GB free
  during the off-target search.

## Installation

    git clone <this-repository> tguide
    cd tguide

**Use conda**, not `venv`: it is needed for Cas-OFFinder anyway, and the
efficiency model needs a newer `libstdc++` than a plain `venv` provides
([ml/README.md](ml/README.md) describes the symptom if you hit it).

    conda create -p ./env python=3.12
    conda activate ./env
    pip install -r requirements.txt

### At least one genome

    python scripts/download_genomes_2bit.py human

That script converts with `faToTwoBit`, so either install it:

    conda install -c bioconda ucsc-fatotwobit

or skip it and use the bundled converter, which needs nothing extra:

    wget <the .fa.gz URL printed by the script>
    python fasta_to_2bit.py genome.fa.gz genomes/<name>.2bit

[GENOMES.md](GENOMES.md) lists all 33 download names. One file per genome is
all that is needed; off-target search reads the assembly directly.

### The efficiency model (optional)

The CNN and RNN score columns need the published TEEP weights, which are not
bundled - see [ml/README.md](ml/README.md). Skip it and everything else still
works: those two columns show `-` and nothing else changes.

## Adding your own genome

T-GUIDE is not limited to the 33 assemblies it knows about. Any genome you have
as FASTA or `.2bit` can be registered with four small edits and a restart -
see *Adding your own genome* in [GENOMES.md](GENOMES.md).

## Running it

For development:

    python backend.py

Then open http://localhost:5010.

For anything shared, use gunicorn with the supplied configuration:

    gunicorn -c gunicorn_config.py backend:app

That binds `0.0.0.0:5010` with one worker and eight threads. **Keep it at
one worker**: the job queue lives in the worker process, and a second
worker would run a second queue and let two analyses compete for memory.
Raise `threads` instead.

### Behind a web server

Proxy your HTTPS virtual host to port 5010 and leave the port closed to the
internet. Apache:

    ProxyPass        / http://127.0.0.1:5010/
    ProxyPassReverse / http://127.0.0.1:5010/

Nginx needs `proxy_pass http://127.0.0.1:5010;` plus the usual `Host` and
`X-Forwarded-*` headers. There is no built-in rate limiting, so add it here if
the instance is public.

### Off-target search covers every guide

Every guide a locus returns gets the genome-wide off-target search - there is
no cap. All guides go into a single Cas-OFFinder run, so the genome is scanned
once however many there are; a larger job costs more in parsing and memory, not
in repeated scans.

### Settings for a public deployment

All optional, and all off by default so that a fresh clone behaves sensibly:

| Variable | Effect |
|---|---|
| `TGUIDE_CORS_ORIGINS` | Comma-separated origins allowed to call the API cross-site. Default: localhost only. |
| `TGUIDE_CANONICAL_URL` | If set, GET/HEAD requests arriving with any other `Host` are redirected here. Use it to stop people reaching the app directly on its port and bypassing your proxy. Unset means no redirects. |
| `TGUIDE_ALLOWED_HOSTS` | Extra `Host` values to serve directly when the above is set. |

### As a service

    [Unit]
    Description=T-GUIDE
    After=network.target

    [Service]
    WorkingDirectory=/path/to/tguide
    Environment="PATH=/path/to/tguide/env/bin:/usr/local/bin:/usr/bin:/bin"
    Environment="LD_LIBRARY_PATH=/path/to/tguide/env/lib"
    ExecStart=/path/to/tguide/env/bin/gunicorn -c gunicorn_config.py backend:app
    Restart=always

    [Install]
    WantedBy=multi-user.target

Gunicorn writes `backend.log` in the working directory and does not rotate it -
roughly 2 MB per million requests. Add a `logrotate` rule with `copytruncate`
if you would rather not watch it grow.

## Layout

    backend.py            Flask app: routes, job queue, analysis pipeline
    config.py             genome registry, Cas-OFFinder discovery, paths
    sequence_locator.py   places a pasted sequence in the genome
    ucsc_map.py           maps our assemblies to UCSC databases
    gunicorn_config.py    production server settings
    tool.html             the interface (also served at /)
    static/js/script.js   the client: guide finding, scoring, drawing
    static/js/gene_search.js   gene autocomplete
    ml/                   wrapper for the TEEP efficiency model
    fasta_to_2bit.py      FASTA -> .2bit, used automatically on first start
    scripts/              genome downloader

Created at runtime, and safe to delete between runs: `jobs/` (per-analysis
working directories, cleaned hourly after 48 hours) and `data/chromalias/`
(cached UCSC chromosome-name tables, re-fetched on demand).

## Citation

A manuscript describing T-GUIDE is under review; this section will carry
the reference once it is published.

If you use the efficiency scores, please also cite the TEEP model, which
is separate work:

> Marquart KF, Mathis N, Mollaysa A, et al. Effective genome editing with
> an enhanced ISDra2 TnpB system and deep learning-predicted ωRNAs.
> *Nat Methods* 2024;21:2084-2093. doi:10.1038/s41592-024-02418-z

Cas-OFFinder:

> Bae S, Park J, Kim JS. Cas-OFFinder: a fast and versatile algorithm that
> searches for potential off-target sites of Cas9 RNA-guided endonucleases.
> *Bioinformatics* 2014;30:1473-1475. doi:10.1093/bioinformatics/btu048

## Contact

Questions and bug reports: please use the feedback form linked on
https://tguide.abrl.in.
