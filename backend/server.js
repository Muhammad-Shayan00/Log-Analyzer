require('dotenv').config();
const express = require('express');
const multer = require('multer');
const cors = require('cors');
const axios = require('axios');
const cloudinary = require('cloudinary').v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const app = express();
const port = process.env.PORT || 3001;
const aiServiceUrl = process.env.AI_SERVICE_URL || 'http://127.0.0.1:5000';

app.use(cors());
app.use(express.json());

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 4 * 1024 * 1024 } // 4MB limit for Vercel
});

app.post('/upload', upload.array('logFiles', 10), async (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res.status(400).send('No files uploaded.');
  }

  let allLogs = [];

  // Process each file
  for (const file of req.files) {
    try {
      // Upload file to Cloudinary
      const uploadResult = await new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream({
          resource_type: 'raw',
          public_id: file.originalname,
          folder: 'uploaded_logs'
        }, (error, result) => {
          if (error) reject(error);
          else resolve(result);
        });
        uploadStream.end(file.buffer);
      });
      console.log('Uploaded to Cloudinary:', uploadResult.secure_url);

      const data = file.buffer.toString('utf8');
      const logs = data.split('\n').filter(line => line.trim());
      allLogs = allLogs.concat(logs);
    } catch (error) {
      console.error('Error processing file:', error);
    }
  }

  // Function to extract endpoint from log line
  function extractEndpoint(log) {
    // Try standard Apache/Nginx format
    let match = log.match(/"(GET|POST|PUT|DELETE|HEAD)\s+([^\s]+)\s+HTTP/);
    if (match) return match[2];

    // Try alternative formats
    match = log.match(/(GET|POST|PUT|DELETE|HEAD)\s+([^\s]+)\s+/);
    if (match) return match[2];

    // Look for URL patterns
    match = log.match(/https?:\/\/[^\s]+([^\s?]*)/);
    if (match) return match[1];

    // Look for path after method
    match = log.match(/\s+\/[^\s?]*/);
    if (match) return match[0].trim();

    return 'unknown';
  }

    // Call Flask API for each log in parallel
    const predictionPromises = allLogs.map(async (log) => {
      try {
        const response = await axios.post(`${aiServiceUrl}/predict`, {
          log_line: log
        });
        return { ...response.data, endpoint: extractEndpoint(log), log };
      } catch (error) {
        console.error('Error predicting for log:', log, error.message);
        return null; // Skip failed predictions
      }
    });

    const predictionResults = await Promise.all(predictionPromises);
    const predictions = predictionResults.filter(pred => pred !== null);

  // Group by endpoint
  const endpointData = {};
  predictions.forEach(pred => {
    const ep = pred.endpoint;
    if (!endpointData[ep]) {
      endpointData[ep] = { attacks: {}, totalLogs: 0 };
    }
    endpointData[ep].totalLogs++;
    const type = pred.attack_type;
    if (!endpointData[ep].attacks[type]) {
      endpointData[ep].attacks[type] = { count: 0, confidences: [] };
    }
    endpointData[ep].attacks[type].count++;
    endpointData[ep].attacks[type].confidences.push(pred.confidence);
  });

  // Function to fetch suggestion from internet
  async function fetchSuggestion(attackType) {
    const urls = {
      sql_injection: 'https://owasp.org/www-community/attacks/SQL_Injection',
      xss: 'https://owasp.org/www-community/attacks/xss/',
      path_traversal: 'https://owasp.org/www-community/attacks/Path_Traversal',
      command_injection: 'https://owasp.org/www-community/attacks/Command_Injection',
      brute_force: 'https://owasp.org/www-community/attacks/Brute_force_attack',
      normal: 'No action needed.'
    };
    if (attackType === 'normal') return urls.normal;
    try {
      const response = await axios.get(urls[attackType], { timeout: 5000 });
      // Extract a summary or prevention section
      const html = response.data;
      // Simple extraction: look for prevention or how to prevent
      const preventionMatch = html.match(/prevention|how to prevent|mitigation/i);
      if (preventionMatch) {
        // For simplicity, return a message
        return `Refer to OWASP guidelines for ${attackType.replace('_', ' ')} prevention.`;
      }
      return `Check OWASP for ${attackType.replace('_', ' ')} details.`;
    } catch (error) {
      // Fallback to hardcoded
      const fallbacks = {
        sql_injection: "Use prepared statements and parameterized queries. Validate and sanitize all user inputs.",
        xss: "Escape all user inputs. Use CSP.",
        path_traversal: "Validate file paths. Use allowlists.",
        command_injection: "Avoid user input in commands.",
        brute_force: "Implement rate limiting.",
        normal: "No action needed."
      };
      return fallbacks[attackType] || "Investigate further.";
    }
  }

  // Calculate average confidence and add suggestions
  const uniqueTypes = new Set();
  predictions.forEach(pred => uniqueTypes.add(pred.attack_type));
  const suggestionPromises = Array.from(uniqueTypes).map(type => fetchSuggestion(type));
  const suggestionResults = await Promise.all(suggestionPromises);
  const suggestions = {};
  Array.from(uniqueTypes).forEach((type, i) => {
    suggestions[type] = suggestionResults[i];
  });

  for (const ep in endpointData) {
    for (const type in endpointData[ep].attacks) {
      const confs = endpointData[ep].attacks[type].confidences;
      endpointData[ep].attacks[type].avgConfidence = confs.reduce((a, b) => a + b, 0) / confs.length;
      endpointData[ep].attacks[type].suggestion = suggestions[type];
    }
  }

  res.json({ endpointData, totalLogs: allLogs.length });
});

app.get('/', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Backend is running' });
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Server is running fine in development' });
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
  });
}

module.exports = app;