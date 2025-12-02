# AI Model Training Script

import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, StandardScaler
import torch
import torch.nn as nn
from torch.utils.data import Dataset, DataLoader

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

# ==================== LOAD DATA FROM CSV ====================
def load_data_from_csv(csv_file='security_logs_dataset_10000.csv'):
    """Load data from CSV file"""
    df = pd.read_csv(csv_file)
    features_df = df.drop(['label', 'raw_log'], axis=1)
    labels = df['label'].tolist()
    return features_df, labels

# ==================== TRAINING ====================
print("Training AI model...")

# Load data from CSV
features_df, labels = load_data_from_csv()

# Use features from CSV
df = features_df
feature_columns = df.columns.tolist()

# Encode labels
label_encoder = LabelEncoder()
encoded_labels = label_encoder.fit_transform(labels)

# Scale features
scaler = StandardScaler()
features_scaled = scaler.fit_transform(df.values)

# Split data
X_train, X_test, y_train, y_test = train_test_split(features_scaled, encoded_labels, test_size=0.2, random_state=42)

# Create datasets
train_dataset = SecurityDataset(X_train, y_train)
test_dataset = SecurityDataset(X_test, y_test)

train_loader = DataLoader(train_dataset, batch_size=32, shuffle=True)
test_loader = DataLoader(test_dataset, batch_size=32, shuffle=False)

# Initialize model
input_size = X_train.shape[1]
num_classes = len(label_encoder.classes_)
model = SecurityNet(input_size, num_classes)

# Loss and optimizer
criterion = nn.CrossEntropyLoss()
optimizer = torch.optim.Adam(model.parameters(), lr=0.001)

# Training loop
num_epochs = 100
for epoch in range(num_epochs):
    model.train()
    for features, labels_batch in train_loader: 
        optimizer.zero_grad()
        outputs = model(features)
        loss = criterion(outputs, labels_batch)
        loss.backward()
        optimizer.step()

# Save model package
model_package = {
    'model_state_dict': model.state_dict(),
    'label_encoder': {
        'classes_': label_encoder.classes_
    },
    'scaler': {
        'mean_': scaler.mean_,
        'scale_': scaler.scale_,
        'var_': scaler.var_,
        'n_features_in_': scaler.n_features_in_
    },
    'feature_columns': feature_columns
}

torch.save(model_package, 'security_ai_model_complete.pth')

print("Model trained and saved as security_ai_model_complete.pth")