# Efficiency prediction model (TEEP)

T-GUIDE does not train its own efficiency model. It calls **TEEP**
(TnpB Editing Efficiency Predictor), published by the UZH Division of
Quantitative Biomedicine, and reports its output unchanged.

**This directory deliberately contains no model code and no weights.**
Only `real_model_wrapper.py` is ours: it loads TEEP and feeds it a
20-nucleotide protospacer. Everything else is fetched from the authors
(see *Installing the model* below), so that you get their files under
their own licence rather than a copy made by us.

## Source

| | |
|---|---|
| Paper | Marquart KF, Mathis N, Mollaysa A, *et al.* Effective genome editing with an enhanced ISDra2 TnpB system and deep learning-predicted ωRNAs. *Nat Methods* 2024;21:2084-2093. |
| DOI | [10.1038/s41592-024-02418-z](https://doi.org/10.1038/s41592-024-02418-z) |
| Open access | https://pmc.ncbi.nlm.nih.gov/articles/PMC7617648/ |
| Code | https://github.com/uzh-dqbm-cmi/Tnpb |
| Licence | https://github.com/uzh-dqbm-cmi/Tnpb/blob/master/LICENCE.txt |
| Weights | Dropbox link given in that repository's README |
| Authors' own web app | https://www.tnpb.app/ |

TEEP was trained on 10,211 measured target sites and reports r > 0.8 on
held-out data. T-GUIDE uses the released weights as they are: no
retraining, no fine-tuning, no recalibration.

## What T-GUIDE uses, and what it does not

The repository ships CNN, RNN, FFN and Transformer architectures plus an
XGBoost baseline. T-GUIDE loads **CNN_v2 and RNN_v2 only**, both the
`protospacer` / `train_val` variants, and averages the **five training
runs** released for each so the numbers agree with the authors' web app.

The two scores are reported **separately**, as CNN and RNN. They are not
averaged, blended or combined into a single number.

## Scope, and why the numbers are labelled as estimates

TEEP was trained on **ISDra2** TnpB. T-GUIDE lets you pick other
orthologues, and for those the model is applied outside the system it was
trained on. In testing, the predictions stayed broadly concordant for
ISDra2, while for other orthologues such as ISDge10 the values were
similar but the ranking was not reproduced exactly. The interface
therefore marks scores for non-ISDra2 orthologues as uncalibrated
estimates. Treat them as a guide to prioritisation, not as a measurement.

## Licence - read this before installing

TEEP is **not** under an open-source licence, and its terms are stricter than
T-GUIDE's. Read `LICENCE.txt` in the authors' repository before you install it.
In summary, you agree that:

- you will not use the code, or anything derived from it, for **any commercial
  purpose whatsoever**;
- you are an actively enrolled student, post-doctoral researcher or faculty
  member at a degree-granting educational institution;
- you will use it only for educational, instructional or non-commercial
  research purposes;
- you will **not redistribute unmodified versions** of the code;
- you will credit Marquart *et al.* in any use of it.

Two consequences worth being explicit about.

**This is why nothing from TEEP is in this repository.** Shipping the model
code or the weights here would be redistributing them unmodified, which that
licence forbids. You fetch them from the authors and accept their terms
directly, which is also the only way you can be sure you have the files they
published.

**T-GUIDE's own terms do not extend to TEEP.** Whatever terms cover this
repository covers our code only. If you install the model, the CNN and RNN
efficiency columns are governed by the terms above - so a commercial user, or
anyone outside an academic institution, should not install it. Everything else
in T-GUIDE works without it.

## Installing the model

1. Fetch the authors' code into this directory:

       cd ml
       git clone https://github.com/uzh-dqbm-cmi/Tnpb.git uzh-dqbm-cmi_TnpB

2. Download the trained weights from the Dropbox link in that
   repository's README, and unpack them so that the five-fold directories
   sit under `uzh-dqbm-cmi_TnpB/output/`:

       ml/uzh-dqbm-cmi_TnpB/output/CNN_v2/protospacer/train_val/run_0 ... run_4
       ml/uzh-dqbm-cmi_TnpB/output/RNN_v2/protospacer/train_val/run_0 ... run_4

   Each `run_N` directory must contain `config/mconfig.pkl` and
   `model_statedict/CNN.pkl` (or `RNN.pkl`).

   No git? Download the repository's ZIP from GitHub and unpack it to the
   same directory name.

3. Check it loads, from the project root:

       python -c "import ml.real_model_wrapper"

   Silence means success. If you see

       Error importing TEEP model components: ... CXXABI_1.3.15 not found

   the model is installed correctly but your `libstdc++` is too old for the
   `scipy` and `pandas` wheels it imports. Use a conda environment, or install
   `libstdcxx-ng` from conda-forge and set `LD_LIBRARY_PATH` to that `lib`
   directory. See *Why conda, concretely* in the main README.

4. Confirm it actually scores:

       python -c "import sys; sys.path.insert(0,'.'); \
         from ml.real_model_wrapper import batch_predict_efficiency; \
         print(batch_predict_efficiency(['GAAGTTCTCCGGCATTCTTT']))"

   should print something like
   `{'GAAGTTCTCCGGCATTCTTT': {'cnn': 17.92..., 'rnn': 19.07...}}`.
   Zeros or an empty result mean it is not loaded.

If the weights are absent the rest of T-GUIDE still runs: guide
identification, TAM matching, off-target search, primer design and the genome
browser do not depend on this model. The wrapper does not raise - it logs
`TEEP model not installed` once and returns no scores, so the CNN and RNN
columns show **`-`**. A dash rather than 0.0 on purpose: a guide that genuinely
scores near zero would otherwise be indistinguishable from one that was never
scored, and the two mean very different things.

## Citation

If you use the efficiency scores, cite the TEEP paper above in addition
to T-GUIDE. The model is the authors' work, not ours.
