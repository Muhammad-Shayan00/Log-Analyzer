import streamlit as st
import pandas as pd
import numpy as np
import re
import torch
import torch.nn as nn
from sklearn.preprocessing import LabelEncoder, StandardScaler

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

# ==================== STREAMLIT APP ====================
st.title("🔒 AI-Powered Security Log Analyzer")
st.markdown("Analyze log entries for potential security threats using machine learning.")

# Load model
@st.cache_resource
def load_predictor():
    try:
        predictor = SecurityAIPredictor('security_ai_model_complete.pth')
        return predictor
    except FileNotFoundError:
        st.error("Model file 'security_ai_model_complete.pth' not found. Please train the model first by running app.py")
        return None

predictor = load_predictor()

if predictor:
    st.success("✅ Model loaded successfully!")
    
    # Input section
    st.header("Log Analysis")
    log_input = st.text_area(
        "Enter a log line to analyze:",
        placeholder='Example: 192.168.1.100 - - [15/Oct/2023:10:15:32 +0000] "GET /search?q=1\' UNION SELECT password FROM users HTTP/1.1" 500 234',
        height=100
    )
    
    if st.button("🔍 Analyze Log", type="primary"):
        if log_input.strip():
            with st.spinner("Analyzing..."):
                result = predictor.predict(log_input)
            
            # Display results
            st.header("Analysis Results")
            
            col1, col2 = st.columns(2)
            
            with col1:
                if result['is_attack']:
                    st.error(f"🚨 **Attack Detected!**")
                    st.write(f"**Type:** {result['attack_type'].replace('_', ' ').title()}")
                else:
                    st.success("✅ **Normal Activity**")
                    st.write(f"**Type:** {result['attack_type'].title()}")
                
                st.metric("Confidence", f"{result['confidence']:.2%}")
            
            with col2:
                st.subheader("Probabilities")
                probs_df = pd.DataFrame({
                    'Attack Type': [k.replace('_', ' ').title() for k in result['all_probabilities'].keys()],
                    'Probability': [f"{v:.2%}" for v in result['all_probabilities'].values()]
                })
                st.dataframe(probs_df, use_container_width=True)
            
            # Feature extraction details
            with st.expander("📊 Extracted Features"):
                features = extract_detailed_features(log_input)
                features_df = pd.DataFrame(list(features.items()), columns=['Feature', 'Value'])
                st.dataframe(features_df, use_container_width=True)
        else:
            st.warning("Please enter a log line to analyze.")
    
    # Sample logs
    st.header("Sample Logs")
    st.markdown("Try these sample log entries:")
    
    sample_logs = {
        "Normal": '192.168.1.100 - - [15/Oct/2023:10:15:32 +0000] "GET /index.html HTTP/1.1" 200 1024',
        "SQL Injection": '192.168.1.100 - - [15/Oct/2023:10:15:32 +0000] "GET /search?q=1\' UNION SELECT password FROM users HTTP/1.1" 500 234',
        "XSS": '192.168.1.100 - - [15/Oct/2023:10:15:32 +0000] "GET /search?q=<script>alert(\'xss\')</script> HTTP/1.1" 200 1024',
        "Path Traversal": '192.168.1.100 - - [15/Oct/2023:10:15:32 +0000] "GET /../../../etc/passwd HTTP/1.1" 404 0',
        "Command Injection": '192.168.1.100 - - [15/Oct/2023:10:15:32 +0000] "GET /ping?host=;ls HTTP/1.1" 200 1024',
        "Brute Force": '192.168.1.100 - - [15/Oct/2023:10:15:32 +0000] "POST /login HTTP/1.1" 401 234'
    }
    
    for name, log in sample_logs.items():
        if st.button(f"Load {name} Sample", key=name):
            st.session_state.log_input = log
            st.rerun()
    
    # About section
    st.header("About")
    st.markdown("""
    This AI model analyzes web server log entries to detect various types of security attacks:
    
    - **SQL Injection**: Attempts to manipulate database queries
    - **XSS (Cross-Site Scripting)**: Attempts to inject malicious scripts
    - **Path Traversal**: Attempts to access files outside the web root
    - **Command Injection**: Attempts to execute system commands
    - **Brute Force**: Repeated failed authentication attempts
    
    The model uses machine learning to extract features from log lines and classify them with high accuracy.
    """)

else:
    st.error("Unable to load the AI model. Please ensure the model file exists and try again.")