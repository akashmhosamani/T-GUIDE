"""
Mock ML Model for TnpB Efficiency Prediction
============================================
This module simulates the behavior of the deep learning models (CNN/RNN/Transformer)
when the actual trained weights are missing.

It provides a 'predict_efficiency' function that returns a heuristic score based on:
1. GC Content (40-60% is better)
2. Sequence complexity
3. Poly-T penalties (TnpB guides shouldn't have TTTT)

This serves as a placeholder to demonstrate the "Efficiency Ranking" feature 
in the T-GUIDE web tool.
"""

import random

def calculate_gc(sequence):
    """Calculate GC content percentage"""
    if not sequence:
        return 0
    g = sequence.count('G')
    c = sequence.count('C')
    return ((g + c) / len(sequence)) * 100

def predict_efficiency(sequence):
    """
    Predict efficiency score (0-100) for a single guide sequence.
    
    Args:
        sequence (str): 20bp guide sequence
        
    Returns:
        float: Predicted efficiency score
    """
    seq = sequence.upper()
    score = 50.0  # Base score
    
    # 1. GC Content Bonus (Optimal: 40-60%)
    gc = calculate_gc(seq)
    if 40 <= gc <= 60:
        score += 20
    elif 30 <= gc < 40 or 60 < gc <= 70:
        score += 10
    else:
        score -= 10
        
    # 2. Motif Penalties (TnpB specific)
    # Poly-T signals can terminate transcription or reduce efficiency
    if 'TTTT' in seq:
        score -= 30
    elif 'TTT' in seq:
        score -= 10
        
    # 3. Position-specific heuristics (mocking the "Discount Factors")
    # G/C at the seed end (3' end of spacer for TnpB is often seed-like) might be better
    if seq.endswith('GG') or seq.endswith('GC') or seq.endswith('CG'):
        score += 5
        
    # 4. Random variance to simulate model complexity (so not all look identical)
    # In production, this would be the actual neural net output
    # seeding with sequence ensures deterministic output for same sequence
    random.seed(seq) 
    variance = random.uniform(-5, 5)
    score += variance
    
    # Clamp between 0 and 100
    return max(0.0, min(100.0, score))

def batch_predict_efficiency(sequences):
    """
    Predict efficiency for a list of sequences.
    
    Args:
        sequences (list): List of guide strings
        
    Returns:
        dict: Mapping of sequence -> {'cnn': score, 'rnn': score}
    """
    results = {}
    for seq in sequences:
        score = predict_efficiency(seq)
        # For mock, we'll just vary them slightly
        results[seq] = {
            'cnn': score,
            'rnn': max(0.0, min(100.0, score + random.uniform(-2, 2)))
        }
    return results
