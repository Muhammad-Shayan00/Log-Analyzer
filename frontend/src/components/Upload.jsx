import { useState } from 'react'
import { Typography, Box, Button, LinearProgress, Alert } from '@mui/material'
import { CloudUpload, Shield, Analytics, Lock, FileUpload, Security, ArrowRight, X } from '@mui/icons-material'
import axios from 'axios'

const Upload = ({ setCurrentSection, setResult }) => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3001'
  const [files, setFiles] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [dragActive, setDragActive] = useState(false)

  const handleFileChange = (e) => {
    setFiles(Array.from(e.target.files))
    setError(null)
  }

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    const droppedFiles = Array.from(e.dataTransfer.files)
    setFiles(droppedFiles)
    setError(null)
  }

  const removeFile = (index) => {
    setFiles(files.filter((_, i) => i !== index))
  }

  const handleUpload = async () => {
    if (files.length === 0) return

    setLoading(true)
    setError(null)
    const formData = new FormData()
    files.forEach(file => {
      formData.append('logFiles', file)
    })

    try {
      const response = await axios.post(`${backendUrl}/upload`, formData)
      setResult(response.data)
      setCurrentSection('dashboard')
    } catch (error) {
      console.error('Error uploading files:', error)
      setError('Error uploading files. Make sure backend and AI API are running.')
    } finally {
      setLoading(false)
    }
  }

  const features = [
    { icon: <Shield sx={{ fontSize: 28 }} />, text: 'Military-grade encryption', desc: 'Your data is protected' },
    { icon: <Analytics sx={{ fontSize: 28 }} />, text: 'Advanced AI analysis', desc: 'Real-time threat detection' },
    { icon: <Lock sx={{ fontSize: 28 }} />, text: 'Secure processing', desc: 'Enterprise-grade security' }
  ]

  return (
    <Box sx={{
      minHeight: '100vh',
      width: '100vw',
      background: 'linear-gradient(135deg, #000000 0%, #1a1a1a 50%, #000000 100%)',
      position: 'relative',
      overflow: 'auto',
      py: 3,
      px: { xs: 2, sm: 3, md: 4 }
    }}>
      {/* Animated background elements */}
      <Box sx={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        overflow: 'hidden',
        zIndex: 0,
        '&::before': {
          content: '""',
          position: 'absolute',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(255, 140, 0, 0.1) 0%, transparent 70%)',
          top: '-100px',
          right: '-100px',
          borderRadius: '50%',
          animation: 'float 6s ease-in-out infinite'
        },
        '&::after': {
          content: '""',
          position: 'absolute',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(255, 140, 0, 0.08) 0%, transparent 70%)',
          bottom: '-50px',
          left: '-50px',
          borderRadius: '50%',
          animation: 'float 8s ease-in-out infinite reverse'
        }
      }} />

      <Box sx={{ 
        position: 'relative', 
        zIndex: 1, 
        maxWidth: '1200px', 
        mx: 'auto',
        mt: -2 // Pull content up further
      }}>
        {/* Header Section */}
        <Box sx={{ mb: 0, textAlign: 'center' }}> {/* Reduced margin bottom */}
          <Typography
            variant="body2"
            sx={{
              fontSize: '0.9rem',
              fontWeight: 600,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: '#FF8C00',
              mb: 2,
              textShadow: '0 0 10px rgba(255, 140, 0, 0.5)'
            }}
          >
            SECURE UPLOAD PORTAL
          </Typography>
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '2.2rem', md: '3rem' }, // Slightly smaller font sizes
              fontWeight: 800,
              color: '#FFFFFF',
              mb: 2, // Reduced margin
              lineHeight: 1.2,
              textShadow: '0 0 20px rgba(255, 140, 0, 0.3)'
            }}
          >
            Upload Your Logs
            <br />
            <Box component="span" sx={{ color: '#FF8C00' }}>
              Start Analysis
            </Box>
          </Typography>
          <Typography
            variant="h6"
            sx={{
              fontSize: { xs: '0.9rem', md: '1.1rem' }, // Slightly smaller font
              color: 'rgba(255, 255, 255, 0.7)',
              maxWidth: '700px',
              mx: 'auto',
              fontWeight: 400,
              lineHeight: 1.6
            }}
          >
            Upload your security logs and let our AI-powered system detect threats in real-time. Supports .log, .txt, .json, and .csv formats.
          </Typography>
        </Box>

        {/* Features Section */}
        <Box sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
          gap: 3,
          mb: 6 // Reduced margin
        }}>
          {features.map((feature, index) => (
            <Box
              key={index}
              sx={{
                p: 3, // Reduced padding
                borderRadius: 2,
                background: 'linear-gradient(135deg, rgba(255, 140, 0, 0.05) 0%, rgba(0, 0, 0, 0.3) 100%)',
                border: '1px solid rgba(255, 140, 0, 0.2)',
                backdropFilter: 'blur(10px)',
                transition: 'all 0.3s ease',
                textAlign: 'center',
                '&:hover': {
                  transform: 'translateY(-5px)',
                  borderColor: 'rgba(255, 140, 0, 0.5)',
                  background: 'linear-gradient(135deg, rgba(255, 140, 0, 0.1) 0%, rgba(0, 0, 0, 0.4) 100%)',
                  boxShadow: '0 10px 30px rgba(255, 140, 0, 0.2)'
                }
              }}
            >
              <Box sx={{
                color: '#FF8C00',
                mb: 2,
                display: 'flex',
                justifyContent: 'center',
                filter: 'drop-shadow(0 0 8px rgba(255, 140, 0, 0.4))'
              }}>
                {feature.icon}
              </Box>
              <Typography sx={{ fontSize: '1rem', fontWeight: 700, color: '#FFFFFF', mb: 1 }}>
                {feature.text}
              </Typography>
              <Typography sx={{ fontSize: '0.85rem', color: 'rgba(255, 255, 255, 0.6)' }}>
                {feature.desc}
              </Typography>
            </Box>
          ))}
        </Box>

        {/* Upload Area */}
        <Box sx={{
          maxWidth: '900px',
          mx: 'auto',
          mb: 4 // Reduced margin
        }}>
          {error && (
            <Alert
              severity="error"
              sx={{
                mb: 3,
                borderRadius: 2,
                bgcolor: 'rgba(239, 68, 68, 0.1)',
                border: '1px solid rgba(239, 68, 68, 0.5)',
                color: '#FF6B6B',
                '& .MuiAlert-icon': {
                  color: '#FF6B6B'
                }
              }}
            >
              {error}
            </Alert>
          )}

          {/* Drop Zone */}
          <Box
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => document.getElementById('file-input').click()}
            sx={{
              border: '2px dashed',
              borderColor: dragActive ? '#FF8C00' : 'rgba(255, 140, 0, 0.3)',
              borderRadius: 3,
              p: 5, // Reduced padding
              textAlign: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              background: dragActive 
                ? 'linear-gradient(135deg, rgba(255, 140, 0, 0.15) 0%, rgba(0, 0, 0, 0.3) 100%)'
                : 'linear-gradient(135deg, rgba(255, 140, 0, 0.05) 0%, rgba(0, 0, 0, 0.2) 100%)',
              '&:hover': {
                borderColor: '#FF8C00',
                background: 'linear-gradient(135deg, rgba(255, 140, 0, 0.1) 0%, rgba(0, 0, 0, 0.3) 100%)',
                boxShadow: '0 10px 40px rgba(255, 140, 0, 0.15)'
              }
            }}
          >
            <input
              type="file"
              multiple
              onChange={handleFileChange}
              style={{ display: 'none' }}
              id="file-input"
              accept=".log,.txt,.json,.csv"
            />
            <Box sx={{
              color: '#FF8C00',
              mb: 2,
              display: 'flex',
              justifyContent: 'center',
              fontSize: '3rem',
              filter: 'drop-shadow(0 0 10px rgba(255, 140, 0, 0.4))'
            }}>
              <CloudUpload sx={{ fontSize: '3.5rem' }} /> {/* Slightly smaller icon */}
            </Box>
            <Typography sx={{
              fontSize: '1.2rem', // Slightly smaller font
              fontWeight: 700,
              color: '#FFFFFF',
              mb: 1
            }}>
              {dragActive ? 'Drop your files here' : 'Drag files here or click to browse'}
            </Typography>
            <Typography sx={{
              fontSize: '0.9rem', // Slightly smaller font
              color: 'rgba(255, 255, 255, 0.6)',
              mb: 2
            }}>
              Supports: .log, .txt, .json, .csv (Max 4MB per file)
            </Typography>
          </Box>

          {/* Selected Files */}
          {files.length > 0 && (
            <Box sx={{ mt: 3 }}> {/* Reduced margin */}
              <Typography sx={{
                fontSize: '0.95rem', // Slightly smaller font
                fontWeight: 700,
                color: '#FF8C00',
                mb: 2, // Reduced margin
                textTransform: 'uppercase',
                letterSpacing: '0.1em'
              }}>
                Selected Files ({files.length})
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {files.map((file, index) => (
                  <Box
                    key={index}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      p: 2.5, // Reduced padding
                      borderRadius: 2,
                      background: 'linear-gradient(135deg, rgba(255, 140, 0, 0.08) 0%, rgba(0, 0, 0, 0.3) 100%)',
                      border: '1px solid rgba(255, 140, 0, 0.2)',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        borderColor: 'rgba(255, 140, 0, 0.4)',
                        background: 'linear-gradient(135deg, rgba(255, 140, 0, 0.12) 0%, rgba(0, 0, 0, 0.35) 100%)'
                      }
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1 }}>
                      <FileUpload sx={{ color: '#FF8C00', fontSize: '1.3rem' }} /> {/* Slightly smaller icon */}
                      <Box>
                        <Typography sx={{ color: '#FFFFFF', fontWeight: 600, fontSize: '0.9rem' }}> {/* Smaller font */}
                          {file.name}
                        </Typography>
                        <Typography sx={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: '0.8rem' }}> {/* Smaller font */}
                          {(file.size / 1024 / 1024).toFixed(2)} MB
                        </Typography>
                      </Box>
                    </Box>
                    <Button
                      onClick={(e) => {
                        e.stopPropagation()
                        removeFile(index)
                      }}
                      sx={{
                        minWidth: 'auto',
                        p: 1,
                        color: 'rgba(255, 255, 255, 0.6)',
                        '&:hover': {
                          color: '#FF8C00',
                          bgcolor: 'rgba(255, 140, 0, 0.1)'
                        }
                      }}
                    >
                      <X sx={{ fontSize: '1.1rem' }} /> {/* Slightly smaller icon */}
                    </Button>
                  </Box>
                ))}
              </Box>
            </Box>
          )}

          {/* Upload Button */}
          <Box sx={{ mt: 5, display: 'flex', gap: 3, justifyContent: 'center', flexWrap: 'wrap' }}> {/* Reduced margin */}
            <Button
              onClick={handleUpload}
              disabled={loading || files.length === 0}
              sx={{
                px: 6,
                py: 1.6, // Slightly smaller button
                borderRadius: 2,
                fontSize: '0.95rem', // Slightly smaller font
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                background: 'linear-gradient(135deg, #FF8C00 0%, #FF6B00 100%)',
                color: '#FFFFFF',
                border: '2px solid #FF8C00',
                transition: 'all 0.3s ease',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: '-100%',
                  width: '100%',
                  height: '100%',
                  background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)',
                  transition: 'left 0.5s ease'
                },
                '&:hover:not(:disabled)': {
                  transform: 'translateY(-3px)',
                  boxShadow: '0 15px 40px rgba(255, 140, 0, 0.4)',
                  borderColor: '#FFB84D',
                  '&::before': {
                    left: '100%'
                  }
                },
                '&:disabled': {
                  opacity: 0.5,
                  cursor: 'not-allowed'
                }
              }}
            >
              {loading ? (
                <>
                  <Security sx={{ animation: 'spin 1s linear infinite' }} />
                  Analyzing...
                </>
              ) : (
                <>
                  <Shield sx={{ fontSize: '1.1rem' }} /> {/* Slightly smaller icon */}
                  Start Analysis
                  <ArrowRight sx={{ fontSize: '1.1rem' }} /> {/* Slightly smaller icon */}
                </>
              )}
            </Button>
            <Button
              onClick={() => setCurrentSection('home')}
              sx={{
                px: 6,
                py: 1.6, // Slightly smaller button
                borderRadius: 2,
                fontSize: '0.95rem', // Slightly smaller font
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                background: 'transparent',
                color: '#FF8C00',
                border: '2px solid rgba(255, 140, 0, 0.5)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  borderColor: '#FF8C00',
                  background: 'rgba(255, 140, 0, 0.1)',
                  boxShadow: '0 10px 30px rgba(255, 140, 0, 0.2)'
                }
              }}
            >
              Back to Home
            </Button>
          </Box>

          {/* Loading Progress */}
          {loading && (
            <Box sx={{ mt: 3 }}> {/* Reduced margin */}
              <LinearProgress
                sx={{
                  height: 6,
                  borderRadius: 3,
                  bgcolor: 'rgba(255, 140, 0, 0.1)',
                  '& .MuiLinearProgress-bar': {
                    borderRadius: 3,
                    background: 'linear-gradient(90deg, #FF8C00, #FFB84D, #FF8C00)',
                    backgroundSize: '200% 100%',
                    animation: 'shimmer 2s infinite'
                  }
                }}
              />
              <Typography sx={{
                mt: 2,
                textAlign: 'center',
                color: 'rgba(255, 255, 255, 0.6)',
                fontSize: '0.85rem' // Slightly smaller font
              }}>
                Processing with advanced AI algorithms...
              </Typography>
            </Box>
          )}
        </Box>
      </Box>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </Box>
  )
}

export default Upload