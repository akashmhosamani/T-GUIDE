#!/usr/bin/env bash
# ============================================================
# download_teep_model.sh
# ------------------------------------------------------------
# T-GUIDE uses the TEEP efficiency-prediction model (CNN/RNN)
# from the University of Zurich (uzh-dqbm-cmi/Tnpb).
#
# TEEP is distributed under a NON-COMMERCIAL academic license and
# is therefore NOT redistributed inside the T-GUIDE repository.
# This script fetches it directly from the original source so you
# comply with the TEEP license. By running it you agree to the
# TEEP license terms and to cite the TEEP paper (see README.md).
#
#   Model code : https://github.com/uzh-dqbm-cmi/Tnpb
#   Weights    : Dropbox link published in the TEEP repo README
#   Paper      : https://doi.org/10.1038/s41592-024-02418-z
# ============================================================
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ML_DIR="$(cd "$SCRIPT_DIR/.." && pwd)/ml"
DEST="$ML_DIR/uzh-dqbm-cmi_TnpB"

echo "==> T-GUIDE: installing the TEEP model into: $DEST"

if [ -d "$DEST/output/CNN_v2" ]; then
    echo "    TEEP model already present. Nothing to do."
    exit 0
fi

# 1) Get the model source code from the official GitHub repo
if [ ! -d "$DEST/models" ]; then
    echo "==> Cloning TEEP source code from GitHub ..."
    git clone --depth 1 https://github.com/uzh-dqbm-cmi/Tnpb "$DEST"
fi

# 2) Pre-trained weights (CNN_v2 / RNN_v2, 5 folds each) are hosted on Dropbox
#    per the TEEP repo README. They cannot be auto-downloaded reliably from a
#    shared Dropbox folder, so we ask you to place them manually.
cat <<'EOF'

==> ACTION REQUIRED: download the pre-trained weights
    1. Open the Dropbox link given in the TEEP repository README:
         https://github.com/uzh-dqbm-cmi/Tnpb
    2. Download the trained-model folders (CNN_v2 and RNN_v2).
    3. Place them so the final layout is:
         ml/uzh-dqbm-cmi_TnpB/output/CNN_v2/protospacer/train_val/run_0 .. run_4
         ml/uzh-dqbm-cmi_TnpB/output/RNN_v2/protospacer/train_val/run_0 .. run_4

    T-GUIDE will then load the 5-fold CNN + RNN ensemble automatically.
    (Without the weights, T-GUIDE falls back to ml/mock_model.py so the app
     still starts, but efficiency scores will NOT be real.)

EOF

echo "==> Done. See docs/INSTALL.md for the full setup."
