# T-GUIDE

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.21487017.svg)](https://doi.org/10.5281/zenodo.21487017)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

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

It ships the **tool interface alone**. The public site's home, documentation,
gene-browser and team pages are not included, so what you get is the working
application without our institutional pages. `/` serves the tool directly.

There is **no analytics, tracking or telemetry**: no visitor counter, no
third-party scripts, nothing that reports on who is using it. The services it
does contact are the ones the analysis needs - Ensembl and NCBI for sequence
and annotation, UCSC for chromosome-name tables - plus one cosmetic exception:
`static/css/style.css` begins with an `@import` of two Google Fonts, so each
page load fetches them from `fonts.googleapis.com`. Nothing about the user's
work is sent, but their IP address does reach Google. If you would rather it
did not, delete that first line of `style.css`; the interface falls back to
system fonts and is perfectly usable.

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

- **Python 3.12** (3.10+ should work; 3.12.12 is what the live instance runs)
- **Cas-OFFinder 2.4.1**, which needs an OpenCL runtime
- `wget` and `curl`, for downloading genomes. `faToTwoBit` is optional:
  `fasta_to_2bit.py` is a pure-Python replacement, and its output has
  been checked byte-for-byte against faToTwoBit's.
- About 2 GB of disk for the application and virtual environment, plus
  whatever genomes you choose. One small genome is a few megabytes; all 33
  come to roughly 19 GB.
- Memory use scales with the assembly: a bacterial or fungal genome needs very
  little, while the largest plant and animal genomes need several GB free
  during the off-target search.

## Installation

    git clone <this-repository> tguide
    cd tguide

**Use conda for the environment.** You need it for Cas-OFFinder anyway, and the
efficiency model needs a recent `libstdc++` that a plain `venv` does not
provide - see the note below.

    conda create -p ./env python=3.12
    conda activate ./env
    pip install -r requirements.txt

A plain `venv` works for everything except the efficiency model:

    python3 -m venv env
    source env/bin/activate          # Windows: env\Scripts\activate
    pip install -r requirements.txt

#### Why conda, concretely

The TEEP model imports `scipy` and `pandas`, whose compiled wheels need
`CXXABI_1.3.15` / `GLIBCXX_3.4.29` from `libstdc++`. Distributions a few years
old ship an older one - this project's own server has only `CXXABI_1.3.13` - and
on such a system a `venv` install loads the tool fine but fails the moment it
tries to score, logging:

    Error importing TEEP model components: /lib64/libstdc++.so.6:
    version `CXXABI_1.3.15' not found (required by .../scipy/...)

The efficiency columns then show `-` while everything else works, which is easy
to misread as "the weights are missing". A conda environment ships its own
`libstdc++` and avoids this. If you are already committed to a `venv`, install
a modern runtime beside it:

    conda install -c conda-forge libstdcxx-ng

and point the process at it with `LD_LIBRARY_PATH=/path/to/env/lib`.

### Cas-OFFinder

The off-target search is an external binary, not a Python package:

    conda install -c bioconda cas-offinder

Bioconda builds it for **linux-64, linux-aarch64, osx-64 and osx-arm64** -
there is no Windows package.

Version matters: T-GUIDE parses the **2.4.x** output format (seven columns,
guide id last). Cas-OFFinder 3.x changed that format, so a 3.x binary will not
be read correctly even though it runs. The conda package is 2.4.1, which is
what you want.

Or build it from https://github.com/snugel/cas-offinder. It needs an
OpenCL runtime - `pocl` works on a CPU-only machine:

    conda install -c conda-forge pocl

T-GUIDE finds the binary automatically, looking in `env/bin`, then
`$CONDA_PREFIX/bin`, then your `PATH`, then the usual conda locations. No
configuration needed if it is in any of those.

### At least one genome

    python scripts/download_genomes_2bit.py human

That script converts with `faToTwoBit`, so either install it:

    conda install -c bioconda ucsc-fatotwobit

or skip it and use the bundled converter, which needs nothing extra:

    wget <the .fa.gz URL printed by the script>
    python fasta_to_2bit.py genome.fa.gz genomes/<name>.2bit

[GENOMES.md](GENOMES.md) lists all 33 download names. One file per genome is
all that is needed; off-target search reads the assembly directly.

## Adding your own genome

T-GUIDE is not limited to the 33 assemblies in [GENOMES.md](GENOMES.md). Adding
your own is three small edits and a restart - no build step, nothing generated.

**1. Put the genome in `genomes/`.** A FASTA is fine - just name it after the
genome and leave it there:

    genomes/Vigna_mungo_v1.fa.gz

`.fa`, `.fa.gz`, `.fasta`, `.fna` and a few other extensions are all accepted.
On the next start T-GUIDE converts it to `Vigna_mungo_v1.2bit` once, prints a
line saying so, and uses the `.2bit` from then on. It does not matter whether
you write `'file': 'Vigna_mungo_v1.2bit'` or `'file': 'Vigna_mungo_v1.fa.gz'`
in the config entry below - either spelling is converted and then read as
`.2bit`. Nothing external is needed -
the converter is pure Python and ships with the tool. You can also run it
yourself if you prefer:

    python fasta_to_2bit.py my_genome.fa.gz genomes/Vigna_mungo_v1.2bit

Either way the `file:` entries below name the **`.2bit`**, because that is the
format the tool reads: sequence lookup, primer design and the pasted-sequence
locator all read its packed byte stream directly, which is what makes them
fast. Converting is a one-time cost of a few seconds for a microbial genome and
a few minutes for a large plant or animal one.

**2. `config.py`** - add an entry just below the line `GENOMES = {`:

```python
    'Vigna_mungo_v1': {
        'name': 'Black gram (Vigna mungo)',
        'file': 'Vigna_mungo_v1.2bit',
        'ensembl': 'vigna_mungo',
        'chr_prefix': ''
    },
```

**3. `static/js/script.js`** - the same facts, just below
`const GENOME_CONFIG = {`:

```javascript
    'Vigna_mungo_v1': {
        name: 'Black gram (Vigna mungo)',
        ensembl: 'vigna_mungo',
        api: ENSEMBL_API_MAIN,
        file: 'Vigna_mungo_v1.2bit',
        chr_prefix: ''
    },
```

**4. `tool.html`** - one line, just below `<select id="genomeSelect" ...>`:

```html
<option value="Vigna_mungo_v1">Black gram (Vigna mungo)</option>
```

Restart the server. The genome is in the dropdown and off-target search works
on it. The same key must appear in all three files, and `file:` must match the
name in `genomes/`.

### The two fields worth understanding

**`ensembl`** is the species name Ensembl uses, as listed at
[rest.ensembl.org/info/species](https://rest.ensembl.org/info/species). With a
correct name, gene-symbol search works for your genome straight away.

If Ensembl has no entry for your assembly, set `'ensembl': None` in `config.py`
and `ensembl: null` plus `local_only: true` in `script.js`. Guide design from a
pasted sequence or coordinates then works normally, and gene-symbol search is
simply off for that genome. The bundled rice blast genome is set up this way if
you want a worked example.

**`chr_prefix`** reconciles naming. Ensembl returns coordinates on `1`, `2`,
`X`; some assemblies call the same sequences `chr1`, `chr2`, `chrX`. Use
`'chr'` if your `.2bit` uses `chr` names and Ensembl does not, otherwise leave
it empty. If a gene is found but the sequence looks wrong, check this first.

### Gene autocomplete for a new genome

Optional. The dropdown's suggestions come from a CSV per genome in
`static/downloads/`, registered in `GENOME_CSV` in
`static/js/gene_search.js`. Columns are read by header name, so order does not
matter and extra columns are ignored:

    Gene_Symbol,Ensembl_ID,Chromosome,Start,End,Description,Synonyms
    TP53,ENSG00000141510,17,7668402,7687550,tumor protein p53,P53|LFS1

`Synonyms` is optional and pipe-separated; it is worth filling in, because many
genes are commonly known by a name Ensembl does not use as the primary symbol
(rice `OsCKX2` is stored as `Gn1a`, maize `tb1` as `TCP1`). `Strand` is also
accepted for genomes with no Ensembl entry.

Without a CSV the dropdown simply offers no suggestions for that genome.
Typing a gene symbol or an Ensembl ID still works whenever `ensembl` is set.

### The efficiency model (optional)

The CNN and RNN score columns need the published TEEP weights. Everything
else - guides, TAMs, off-targets, primers, the browser - works without
them. [ml/README.md](ml/README.md) explains where they come from and how
to install them.

**If you skip this, everything else still works.** The server logs
`TEEP model not installed` once and the CNN and RNN columns show **`-`** for
every guide - a dash rather than 0.0, because a zero would be read as a real
prediction of no activity. Guide identification, TAM matching,
off-target search, primer design and the genome browser are unaffected.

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

Proxy your HTTPS virtual host to port 5010. Apache:

    ProxyPass        / http://127.0.0.1:5010/
    ProxyPassReverse / http://127.0.0.1:5010/

Nginx:

    location / {
        proxy_pass http://127.0.0.1:5010;
        proxy_set_header Host              $host;
        proxy_set_header X-Forwarded-For   $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

Port 5010 does not need to be open to the internet; only the proxy has to
reach it. There is no built-in rate limiting, so put that in the proxy if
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

Gunicorn writes `backend.log` in the working directory and does not rotate
it. On the live instance nine months of traffic came to 16 MB; add a
`logrotate` rule with `copytruncate` if you would rather not watch it.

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

The software itself is archived on Zenodo and citable directly:

> Hosamani AM, et al. T-GUIDE: a web platform for TnpB guide RNA design,
> off-target analysis and primer design. Zenodo.
> doi:10.5281/zenodo.21487017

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
