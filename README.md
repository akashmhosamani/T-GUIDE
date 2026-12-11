# T-GUIDE

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.21487017.svg)](https://doi.org/10.5281/zenodo.21487017)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A web tool for designing TnpB guide RNAs. Give it a gene, a pasted sequence or
an NCBI accession. It finds every TAM-flanked target on both strands, predicts
editing efficiency, searches the genome for off-targets, designs validation
primers, and draws the result on a gene model.

Live instance: **https://tguide.abrl.in**

This repository is the application only. Genomes and the efficiency model are
installed separately: see [GENOMES.md](GENOMES.md) and
[ml/README.md](ml/README.md).

No analytics, tracking or third-party requests. The only services contacted are
Ensembl and NCBI for sequence and annotation, and UCSC for chromosome names.

## What it does

- **Three ways in.** A gene symbol or Ensembl ID, a pasted sequence, or an NCBI
  accession - optionally a slice, as `NC_029263.1:20379823-20385975`. All three
  give the same guides for the same locus.
- **Guide identification.** Both strands, spacer 16-25 nt (20 by default),
  across 51 curated TnpB orthologues covering 18 distinct TAMs.
- **Efficiency prediction.** The published TEEP CNN and RNN scores, reported
  separately. Not our model - see [ml/README.md](ml/README.md).
- **Off-target search.** Cas-OFFinder over the whole assembly, up to 5
  mismatches, grouped by where the mismatches fall: 1-12 (seed, no tolerance),
  13-15 (partial), 16+ (little effect).
- **Primer design.** Primer3 pairs flanking each cut site.
- **Annotation.** Each guide labelled exon, intron, UTR or intergenic, with a
  gene-model view and a UCSC link where one exists.

## Platform

Cas-OFFinder is a C++ program needing an OpenCL runtime. It is the only
non-Python piece, and the only reason platform matters.

| | |
|---|---|
| **Linux** | Supported, and the only platform we test on. |
| **macOS** | Expected to work. Untested by us. |
| **Windows** | Not supported - bioconda has no Windows build of Cas-OFFinder, and gunicorn is POSIX-only. Use WSL2 or a container. |

## Requirements

- **Python 3.12** (3.10+ should work)
- **Cas-OFFinder 2.4.1** and an OpenCL runtime
- `wget` and `curl` for downloading genomes
- Disk: a few megabytes per small genome, about 19 GB for all 33. Large
  assemblies need several GB of RAM during the off-target search.

## Installation

    git clone <this-repository> tguide
    cd tguide

**Use conda, not `venv`.** Cas-OFFinder needs it, and the efficiency model needs
a newer `libstdc++` than `venv` provides ([ml/README.md](ml/README.md) describes
the symptom).

    conda create -p ./env python=3.12
    conda activate ./env
    pip install -r requirements.txt

Cas-OFFinder:

    conda install -c bioconda cas-offinder
    conda install -c conda-forge pocl      # OpenCL runtime for a CPU-only machine

### At least one genome

    conda install -c bioconda ucsc-fatotwobit
    python scripts/download_genomes_2bit.py human

[GENOMES.md](GENOMES.md) lists all 33 names, and how to add your own.

### The efficiency model (optional)

The CNN and RNN columns need the TEEP weights, which are not bundled - see
[ml/README.md](ml/README.md). Without them those two columns show `-` and
everything else works normally.

## Running it

    python backend.py

It prints the address to open in a browser. That is all - nothing else to
configure. Set `PORT` if you want a different port.

For a shared instance, run it under gunicorn with the supplied configuration:

    gunicorn -c gunicorn_config.py backend:app

**Keep `workers = 1`.** The job queue lives in the worker, so a second worker
runs a second queue and two analyses compete for memory. Raise `threads`
instead.

If you put it behind a proxy, note that there is no built-in rate limiting, and
that a systemd unit needs `LD_LIBRARY_PATH` set to `env/lib` or the efficiency
model will not load.

## Citation

A manuscript describing T-GUIDE is under review; the reference will go here
once published.

If you use the efficiency scores, cite the TEEP model as well:

> Marquart KF, Mathis N, Mollaysa A, et al. Effective genome editing with an
> enhanced ISDra2 TnpB system and deep learning-predicted ωRNAs.
> *Nat Methods* 2024;21:2084-2093. doi:10.1038/s41592-024-02418-z

Cas-OFFinder:

> Bae S, Park J, Kim JS. Cas-OFFinder: a fast and versatile algorithm that
> searches for potential off-target sites of Cas9 RNA-guided endonucleases.
> *Bioinformatics* 2014;30:1473-1475. doi:10.1093/bioinformatics/btu048

## Contact

Questions and bug reports: use the feedback form linked on
https://tguide.abrl.in.
