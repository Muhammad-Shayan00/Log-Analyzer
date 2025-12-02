# AI Security Model Deployment

This project contains an AI model for detecting web security attacks from log lines.

## Setup

1. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

2. Train the model (if not already trained):
   ```bash
   python app.py
   ```
   This will generate `security_ai_model_complete.pth`

3. Start the API service:
   ```bash
   python api.py
   ```
   The API will run on http://localhost:5000

## API Endpoints

- `GET /health` - Check if the service is running and model is loaded
- `POST /predict` - Predict attack type from a log line

### Predict Endpoint

Send a POST request to `/predict` with JSON body:
```json
{
  "log_line": "192.168.1.100 - - [15/Oct/2023:10:15:32 +0000] \"GET /search?q=1 UNION SELECT password FROM users HTTP/1.1\" 500 234"
}
```

Response:
```json
{
  "attack_type": "sql_injection",
  "confidence": 0.95,
  "is_attack": true,
  "all_probabilities": {
    "normal": 0.02,
    "sql_injection": 0.95,
    "xss": 0.01,
    "path_traversal": 0.01,
    "command_injection": 0.005,
    "brute_force": 0.005
  }
}
```

## Using in Node.js Backend

```javascript
const axios = require('axios');

async function checkLog(logLine) {
  try {
    const response = await axios.post('http://localhost:5000/predict', {
      log_line: logLine
    });
    return response.data;
  } catch (error) {
    console.error('Error calling AI service:', error);
  }
}
```