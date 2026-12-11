"""
Wrapper for TEEP Deep Learning Model (CNN and RNN)
=================================================
This module loads both CNN and RNN pre-trained ensembles for TnpB efficiency prediction.
It returns separate scores for each model type.
"""

import os
import sys
import torch
import numpy as np
import pickle

# Add the TnpB model directory to path so internal imports work
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
TNPB_DIR = os.path.join(BASE_DIR, 'uzh-dqbm-cmi_TnpB')
if TNPB_DIR not in sys.path:
    sys.path.append(TNPB_DIR)

# Import model components
try:
    from models.CNN import PredictionCNN
    from models.RNN import PredictionRNN
    from src.utils import one_hot_encode
except ImportError as e:
    print(f"Error importing TEEP model components: {e}")
    PredictionCNN = None
    PredictionRNN = None
    one_hot_encode = None

class TnpBModelSuite:
    def __init__(self, num_runs=5):
        self.device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
        self.cnn_models = []
        self.rnn_models = []
        self.is_loaded = False
        self.num_runs = num_runs
        
        if not PredictionCNN or not PredictionRNN:
            return

        self.load_all_models()

    def load_cnn_fold(self, run_num):
        model_dir = os.path.join(TNPB_DIR, 'output', 'CNN_v2', 'protospacer', 'train_val', f'run_{run_num}')
        config_path = os.path.join(model_dir, 'config', 'mconfig.pkl')
        weights_path = os.path.join(model_dir, 'model_statedict', 'CNN.pkl')
        
        if not os.path.exists(config_path) or not os.path.exists(weights_path):
            return None

        try:
            with open(config_path, 'rb') as f:
                config = pickle.load(f)
            model_config = config['model_config']
            model = PredictionCNN(k=model_config.k)
            state_dict = torch.load(weights_path, map_location=self.device, weights_only=True)
            model.load_state_dict(state_dict)
            model.to(self.device)
            model.eval()
            return model
        except Exception as e:
            print(f"Error loading CNN fold {run_num}: {e}")
            return None

    def load_rnn_fold(self, run_num):
        model_dir = os.path.join(TNPB_DIR, 'output', 'RNN_v2', 'protospacer', 'train_val', f'run_{run_num}')
        config_path = os.path.join(model_dir, 'config', 'mconfig.pkl')
        weights_path = os.path.join(model_dir, 'model_statedict', 'RNN.pkl')
        
        if not os.path.exists(config_path) or not os.path.exists(weights_path):
            return None

        try:
            with open(config_path, 'rb') as f:
                config = pickle.load(f)
            mc = config['model_config']
            model = PredictionRNN(
                input_dim=20,
                embed_dim=mc.embed_dim,
                hidden_dim=mc.hidden_dim,
                z_dim=mc.z_dim,
                outp_dim=1,
                seq_len=20,
                device=self.device,
                num_hiddenlayers=mc.num_hidden_layers,
                bidirection=mc.bidirection,
                rnn_pdropout=mc.p_dropout,
                rnn_class=mc.rnn_class,
                nonlinear_func=mc.nonlin_func,
                pooling_mode=mc.pooling_mode
            )
            state_dict = torch.load(weights_path, map_location=self.device, weights_only=True)
            model.load_state_dict(state_dict)
            model.to(self.device)
            model.eval()
            return model
        except Exception as e:
            print(f"Error loading RNN fold {run_num}: {e}")
            return None

    def load_all_models(self):
        for i in range(self.num_runs):
            m_cnn = self.load_cnn_fold(i)
            if m_cnn: self.cnn_models.append(m_cnn)
            m_rnn = self.load_rnn_fold(i)
            if m_rnn: self.rnn_models.append(m_rnn)
        
        if self.cnn_models and self.rnn_models:
            self.is_loaded = True
            print(f"TEEP Models loaded (CNN: {len(self.cnn_models)}, RNN: {len(self.rnn_models)})")

    def predict(self, sequences):
        if not self.is_loaded or not sequences:
            return {}
        
        char_map = {'A': 0, 'C': 1, 'T': 2, 'G': 3}
        valid_indices = []
        int_sequences = []
        
        for i, seq in enumerate(sequences):
            seq_up = seq.upper().replace('U', 'T')
            if len(seq_up) == 20 and all(c in char_map for c in seq_up):
                int_seq = [char_map[c] for c in seq_up]
                int_sequences.append(int_seq)
                valid_indices.append(i)
                
        if not int_sequences:
            return {seq: {'cnn': 0.0, 'rnn': 0.0} for seq in sequences}
            
        x_np = np.array(int_sequences, dtype=np.int64)
        x_onehot = one_hot_encode(x_np) 
        x_cnn_tensor = torch.tensor(x_onehot, dtype=torch.float32).to(self.device)
        x_rnn_tensor = torch.tensor(x_np, dtype=torch.int64).to(self.device)
        
        all_cnn_scores = []
        all_rnn_scores = []
        
        with torch.no_grad():
            for model in self.cnn_models:
                all_cnn_scores.append(model(x_cnn_tensor).cpu().numpy())
            for model in self.rnn_models:
                all_rnn_scores.append(model(x_rnn_tensor).cpu().numpy())
        
        cnn_avgs = np.mean(all_cnn_scores, axis=0)
        rnn_avgs = np.mean(all_rnn_scores, axis=0)
        
        results = {}
        for i, seq in enumerate(sequences):
            if i in valid_indices:
                idx = valid_indices.index(i)
                # Reported exactly as the models return them, with no clip.
                # Clipping to 0-100 discarded the sign: the published models
                # give negative values for very poor targets (the TEEP authors'
                # own web app shows e.g. CNN -1.48 for GGACATCTTTTTTTTTTTTT),
                # and every one of those collapsed to 0.0 here, so a confidently
                # bad target was indistinguishable from a marginal one. The
                # upper bound never bound either - the highest score observed
                # across stored jobs is 53.0.
                results[seq] = {
                    'cnn': float(cnn_avgs[idx]),
                    'rnn': float(rnn_avgs[idx])
                }
            else:
                results[seq] = {'cnn': 0.0, 'rnn': 0.0}
                
        return results

# Singleton instance
_model_suite = None

def batch_predict_efficiency(sequences):
    global _model_suite
    if _model_suite is None:
        _model_suite = TnpBModelSuite()
        
    if not _model_suite.is_loaded:
        # The model is not installed (see ml/README.md). Return nothing rather
        # than zeros: the caller already treats a missing score as "no score"
        # and leaves the column blank, whereas 0.0 would be displayed as a real
        # prediction and read as "this guide is inactive".
        if not getattr(batch_predict_efficiency, '_warned', False):
            print("TEEP model not installed: CNN and RNN efficiency columns will "
                  "be left blank. See ml/README.md to install it.")
            batch_predict_efficiency._warned = True
        return {}

        
    return _model_suite.predict(sequences)
