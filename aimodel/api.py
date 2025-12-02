import pandas as pd
import numpy as np
import random
import re
import os
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.metrics import classification_report, accuracy_score, confusion_matrix
import torch
import torch.nn as nn
from torch.utils.data import Dataset, DataLoader
import seaborn as sns
import matplotlib.pyplot as plt
import pickle
from flask import Flask, request, jsonify

# ==================== FEATURE EXTRACTION ====================
def calculate_entropy(text):
    """Calculate Shannon entropy of text"""
    if len(text) == 0:
        return 0
    entropy = 0
    for char in set(text):
        p_x = text.count(char) / len(text)
        if p_x > 0:
            entropy += -p_x * np.log2(p_x)
    return entropy

def extract_detailed_features(log_line):
    """Extract security-relevant features from log lines"""
    features = {}
    log_lower = str(log_line).lower()
    
    # Basic text features
    features['text_length'] = len(log_line)
    features['special_char_count'] = len(re.findall(r'[<>\"\';%&]', log_line))
    features['digit_count'] = len(re.findall(r'\d', log_line))
    features['uppercase_count'] = len(re.findall(r'[A-Z]', log_line))
    
    # SQL Injection patterns
    sql_patterns = [r'union', r'select', r'insert', r'drop', r'or.*1=1', r"';--", r'exec', r'xp_']
    features['sql_score'] = sum(len(re.findall(pattern, log_lower)) for pattern in sql_patterns)
    
    # XSS patterns
    xss_patterns = [r'<script>', r'javascript:', r'alert\(', r'onmouseover=', r'onerror=', r'onload=']
    features['xss_score'] = sum(len(re.findall(pattern, log_lower)) for pattern in xss_patterns)
    
    # Path Traversal patterns
    traversal_patterns = [r'\.\./', r'etc/passwd', r'win\.ini', r'\.\.%2f', r'\.\.%5c']
    features['traversal_score'] = sum(len(re.findall(pattern, log_lower)) for pattern in traversal_patterns)
    
    # Command Injection patterns
    command_patterns = [r';ls', r';cat', r'\|whoami', r'`id`', r'\$\(', r'&&', r'\|\|']
    features['command_score'] = sum(len(re.findall(pattern, log_lower)) for pattern in command_patterns)
    
    # Brute Force indicators
    features['login_attempt'] = 1 if 'login' in log_lower else 0
    features['auth_failure'] = 1 if '401' in log_line or '403' in log_line else 0
    
    # URL/Request features
    features['has_parameters'] = 1 if '?' in log_line else 0
    features['parameter_count'] = log_line.count('&') + (1 if '?' in log_line else 0)
    features['url_depth'] = log_line.count('/')
    
    # HTTP Method
    methods = ['GET', 'POST', 'PUT', 'DELETE', 'HEAD']
    features['http_method'] = next((i for i, method in enumerate(methods) 
                                  if method in log_line), 5)
    
    # Status Code analysis
    status_match = re.search(r'"\s*(\d{3})\s*', log_line)
    features['status_code'] = int(status_match.group(1)) if status_match else 0
    features['is_error'] = 1 if features['status_code'] >= 400 else 0
    features['is_server_error'] = 1 if features['status_code'] >= 500 else 0
    
    # Request size (from log)
    size_match = re.search(r'"\s*\d{3}\s*(\d+)', log_line)
    features['response_size'] = int(size_match.group(1)) if size_match else 0
    
    # Entropy (randomness measure - often higher in attacks)
    features['entropy'] = calculate_entropy(log_line)
    
    return features

# ==================== NEURAL NETWORK ====================
class SecurityDataset(Dataset):
    def __init__(self, features, labels):
        self.features = torch.FloatTensor(features)
        self.labels = torch.LongTensor(labels)
    
    def __len__(self):
        return len(self.features)
    
    def __getitem__(self, idx):
        return self.features[idx], self.labels[idx]

class SecurityNet(nn.Module):
    def __init__(self, input_size, num_classes):
        super(SecurityNet, self).__init__()
        
        self.network = nn.Sequential(
            nn.Linear(input_size, 128),
            nn.ReLU(),
            nn.Dropout(0.3),
            
            nn.Linear(128, 64),
            nn.ReLU(),
            nn.Dropout(0.2),
            
            nn.Linear(64, 32),
            nn.ReLU(),
            
            nn.Linear(32, num_classes)
        )
    
    def forward(self, x):
        return self.network(x)

# ==================== MODEL LOADING ====================
def load_model_package(filename, model):
    """Load model package with proper handling for PyTorch 2.6+"""
    # Load with weights_only=False
    package = torch.load(filename, map_location='cpu', weights_only=False)
    
    # Reconstruct sklearn objects
    label_encoder = LabelEncoder()
    label_encoder.classes_ = package['label_encoder']['classes_']
    
    scaler = StandardScaler()
    scaler.mean_ = package['scaler']['mean_']
    scaler.scale_ = package['scaler']['scale_']
    scaler.var_ = package['scaler']['var_']
    scaler.n_features_in_ = package['scaler']['n_features_in_']
    
    package['label_encoder'] = label_encoder
    package['scaler'] = scaler
    
    model.load_state_dict(package['model_state_dict'])
    
    return package

# ==================== PREDICTOR CLASS ====================
class SecurityAIPredictor:
    def __init__(self, model_path):
        # Initialize model structure first
        self.model = SecurityNet(19, 6)  # Default sizes, will be updated
        package = load_model_package(model_path, self.model)
        
        self.model.eval()
        self.label_encoder = package['label_encoder']
        self.scaler = package['scaler']
        self.feature_columns = package['feature_columns']
        
    def predict(self, log_line):
        # Extract features
        features = extract_detailed_features(log_line)
        
        # Create feature vector in correct order
        feature_vector = [features.get(col, 0) for col in self.feature_columns]
        
        # Scale features
        features_scaled = self.scaler.transform([feature_vector])
        
        # Predict
        with torch.no_grad():
            features_tensor = torch.FloatTensor(features_scaled)
            outputs = self.model(features_tensor)
            probabilities = torch.softmax(outputs, dim=1)
            confidence, prediction = torch.max(probabilities, dim=1)
        
        predicted_label = self.label_encoder.inverse_transform([prediction.item()])[0]
        
        return {
            'attack_type': predicted_label,
            'confidence': confidence.item(),
            'is_attack': predicted_label != 'normal',
            'all_probabilities': {
                self.label_encoder.inverse_transform([i])[0]: prob.item() 
                for i, prob in enumerate(probabilities[0])
            }
        }

# ==================== FLASK API ====================
app = Flask(__name__)

# Load the model (assuming it's trained and saved)
try:
    predictor = SecurityAIPredictor('security_ai_model_complete.pth')
    print("✅ Model loaded successfully!")
except FileNotFoundError:
    print("❌ Model file 'security_ai_model_complete.pth' not found. Please train the model first by running app.py")
    predictor = None

@app.route('/predict', methods=['POST'])
def predict():
    if predictor is None:
        return jsonify({'error': 'Model not loaded. Please train the model first.'}), 500
    
    data = request.get_json()
    if not data or 'log_line' not in data:
        return jsonify({'error': 'Missing log_line in request body'}), 400
    
    log_line = data['log_line']
    try:
        result = predictor.predict(log_line)
        return jsonify(result)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/health', methods=['GET'])
def health():
    return jsonify({'status': 'healthy', 'model_loaded': predictor is not None})

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)