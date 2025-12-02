import { useState, useEffect } from 'react'
import { Box } from '@mui/material'
import Spline from '@splinetool/react-spline'
import ErrorBoundary from './components/ErrorBoundary'
import Home from './components/Home'
import { HeroSection } from './components/hero-section'
import Upload from './components/Upload'
import Dashboard from './components/Dashboard'
import Page from './page'
import './App.css'

function App() {
    const [currentSection, setCurrentSection] = useState('home')
    const [result, setResult] = useState(null)

    const stars = Array.from({ length: 100 }, (_, i) => ({
      id: i,
      left: Math.random() * 100 + '%',
      top: Math.random() * 100 + '%',
      size: Math.random() * 3 + 1 + 'px',
      delay: Math.random() * 2 + 's'
    }))

    // Override #root styles for full width
    const rootStyle = {
      maxWidth: 'none',
      margin: 0,
      padding: 0,
      width: '100vw',
      height: '100vh'
    }

    // Add global style to override #root
    useEffect(() => {
      const root = document.getElementById('root')
      if (root) {
        root.style.maxWidth = 'none'
        root.style.margin = '0'
        root.style.padding = '0'
        root.style.width = '100vw'
        root.style.height = '100vh'
      }
    }, [])

  const sections = {
     home: <Home setCurrentSection={setCurrentSection} />,
     about: <HeroSection setCurrentSection={setCurrentSection} />,
     upload: <Upload setCurrentSection={setCurrentSection} setResult={setResult} />,
     dashboard: <Dashboard result={result} setCurrentSection={setCurrentSection} />
   }

    return (
        <div style={rootStyle}>
          <Box sx={{
            height: '100vh',
            width: '100vw',
            position: 'relative',
            color: 'var(--text-primary)',
            background: 'transparent'
           }}>
             <Box sx={{
               position: 'relative',
               zIndex: 1,
               height: '100vh',
               display: 'flex',
               flexDirection: 'column',
               bgcolor: 'transparent'
             }}>
               {sections[currentSection]}
             </Box>
          </Box>
        </div>
    )
}

export default App
