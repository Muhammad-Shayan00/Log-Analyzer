import { useState } from 'react'
import { AppBar, Toolbar, Typography, Button, Box, IconButton, Drawer, List, ListItem, ListItemText, ListItemIcon, Chip, Badge } from '@mui/material'
import { Menu, Home, Info, CloudUpload, Dashboard as DashboardIcon, Security, Shield, Analytics, Lock } from '@mui/icons-material'

const Nav = ({ currentSection, setCurrentSection, result }) => {
  const [drawerOpen, setDrawerOpen] = useState(false)

  const menuItems = [
    { text: 'Home', icon: <Home />, section: 'home' },
    { text: 'About', icon: <Info />, section: 'about' },
    { text: 'Upload', icon: <CloudUpload />, section: 'upload' },
  ]

  if (result) {
    menuItems.push({ text: 'Dashboard', icon: <DashboardIcon />, section: 'dashboard' })
  }

  const handleMenuClick = (section) => {
    setCurrentSection(section)
    setDrawerOpen(false)
  }

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          bgcolor: 'transparent',
          backdropFilter: 'none',
          borderBottom: 'none',
          boxShadow: 'none',
          zIndex: 1100,
          background: 'transparent',
          position: 'relative'
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between', py: 1.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
            <Box
              sx={{
                p: 1.5,
                borderRadius: 2,
                bgcolor: 'var(--bg-card)',
                border: '1px solid var(--neon-border)',
                mr: 2,
                animation: 'cyber-pulse 2s ease-in-out infinite alternate',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: -2,
                  left: -2,
                  right: -2,
                  bottom: -2,
                  borderRadius: 2,
                  background: 'linear-gradient(45deg, var(--primary), var(--secondary), var(--accent))',
                  zIndex: -1,
                  animation: 'hologram 4s ease-in-out infinite'
                }
              }}
            >
              <Shield sx={{ color: 'var(--text-cyber)', fontSize: 32, filter: 'drop-shadow(0 0 8px var(--primary-glow))' }} />
            </Box>
            <Box>
               <Typography
                 variant="h6"
                 component="div"
                 sx={{
                   fontWeight: 900,
                   fontSize: '1.8rem',
                   background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 30%, var(--accent) 60%, var(--cyber-pink) 100%)',
                   backgroundClip: 'text',
                   WebkitBackgroundClip: 'text',
                   WebkitTextFillColor: 'transparent',
                   letterSpacing: '-0.02em',
                   textShadow: '0 0 20px var(--primary-glow)',
                   animation: 'neon-flicker 4s infinite'
                 }}
               >
                CYBERGUARD AI
              </Typography>
               <Typography
                 variant="caption"
                 sx={{
                   color: 'var(--text-cyber)',
                   fontSize: '0.75rem',
                   letterSpacing: '0.15em',
                   textTransform: 'uppercase',
                   fontWeight: 600,
                   textShadow: '0 0 10px var(--secondary-glow)'
                 }}
               >
                Neural Defense Matrix
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1 }}>
            {menuItems.map((item) => (
              <Button
                key={item.section}
                onClick={() => setCurrentSection(item.section)}
                startIcon={item.icon}
                 sx={{
                   px: 3,
                   py: 1.5,
                   borderRadius: 2,
                   color: currentSection === item.section ? 'var(--text-cyber)' : 'var(--text-secondary)',
                   fontWeight: 600,
                   fontSize: '0.9rem',
                   textTransform: 'none',
                   position: 'relative',
                   transition: 'all 0.3s ease',
                   border: currentSection === item.section ? '1px solid var(--neon-border)' : '1px solid transparent',
                   background: currentSection === item.section ? 'var(--bg-card)' : 'transparent',
                   boxShadow: currentSection === item.section ? 'var(--neon-shadow)' : 'none',
                   '&::before': {
                     content: '""',
                     position: 'absolute',
                     bottom: 0,
                     left: '50%',
                     width: currentSection === item.section ? '100%' : '0%',
                     height: '2px',
                     background: 'linear-gradient(90deg, var(--primary), var(--secondary))',
                     borderRadius: '1px',
                     transition: 'all 0.3s ease',
                     transform: 'translateX(-50%)',
                     boxShadow: currentSection === item.section ? '0 0 10px var(--primary-glow)' : 'none',
                   },
                   '&:hover': {
                     bgcolor: 'var(--bg-card)',
                     borderColor: 'var(--neon-border)',
                     transform: 'translateY(-2px)',
                     color: 'var(--text-cyber)',
                     boxShadow: 'var(--neon-shadow)',
                     '& .MuiSvgIcon-root': {
                       transform: 'scale(1.1)',
                       filter: 'drop-shadow(0 0 6px var(--primary-glow))'
                     }
                   },
                   '& .MuiSvgIcon-root': {
                     transition: 'all 0.2s ease',
                     fontSize: '1.1rem',
                     filter: currentSection === item.section ? 'drop-shadow(0 0 6px var(--primary-glow))' : 'none'
                   }
                 }}
              >
                {item.text}
              </Button>
            ))}


          </Box>

          <IconButton
            onClick={() => setDrawerOpen(true)}
            sx={{
              display: { xs: 'flex', md: 'none' },
              color: 'var(--text-cyber)',
              p: 1.5,
              borderRadius: 2,
              bgcolor: 'var(--bg-card)',
              border: '1px solid var(--neon-border)',
              backdropFilter: 'blur(15px)',
              transition: 'all 0.3s ease',
              boxShadow: 'var(--neon-shadow)',
              '&:hover': {
                bgcolor: 'var(--primary)',
                transform: 'scale(1.05)',
                boxShadow: '0 0 25px var(--primary-glow)',
                borderColor: 'var(--primary)',
                '& .MuiSvgIcon-root': {
                  filter: 'drop-shadow(0 0 8px var(--text-cyber))'
                }
              },
              '& .MuiSvgIcon-root': {
                fontSize: '1.5rem',
                transition: 'filter 0.3s ease'
              }
            }}
          >
            <Menu />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        sx={{
          '& .MuiDrawer-paper': {
            width: 320,
            bgcolor: 'var(--bg-secondary)',
            backdropFilter: 'blur(25px)',
            borderLeft: '1px solid var(--neon-border)',
            background: 'linear-gradient(180deg, rgba(99, 102, 241, 0.08) 0%, rgba(6, 182, 212, 0.08) 50%, rgba(245, 158, 11, 0.06) 100%)',
            boxShadow: '-12px 0 40px rgba(99, 102, 241, 0.2)',
            position: 'relative',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'radial-gradient(circle at 20% 30%, rgba(99, 102, 241, 0.1) 0%, transparent 50%)',
              pointerEvents: 'none'
            }
          }
        }}
      >
        <Box sx={{
          p: 3,
          borderBottom: '1px solid var(--neon-border)',
          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(6, 182, 212, 0.1) 100%)',
          position: 'relative',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'linear-gradient(90deg, transparent, rgba(99, 102, 241, 0.2), transparent)',
            animation: 'neon-flicker 4s infinite',
            pointerEvents: 'none'
          }
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1, position: 'relative', zIndex: 1 }}>
            <Box
              sx={{
                p: 1.5,
                borderRadius: 2,
                bgcolor: 'var(--bg-card)',
                border: '1px solid var(--neon-border)',
                mr: 2,
                animation: 'cyber-pulse 2s ease-in-out infinite alternate',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <Shield sx={{ color: 'var(--text-cyber)', fontSize: 28, filter: 'drop-shadow(0 0 8px var(--primary-glow))' }} />
            </Box>
            <Box>
              <Typography variant="h6" sx={{
                fontWeight: 900,
                color: 'var(--text-primary)',
                fontSize: '1.4rem',
                textShadow: '0 0 15px var(--primary-glow)'
              }}>
                CYBERGUARD AI
              </Typography>
              <Typography variant="caption" sx={{
                color: 'var(--text-cyber)',
                fontSize: '0.7rem',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                textShadow: '0 0 10px var(--secondary-glow)'
              }}>
                Neural Defense Matrix
              </Typography>
            </Box>
          </Box>
        </Box>

        <List sx={{ pt: 2, px: 2 }}>
          {menuItems.map((item) => (
            <ListItem
              button
              key={item.section}
              onClick={() => handleMenuClick(item.section)}
            sx={{
              color: currentSection === item.section ? 'var(--text-cyber)' : 'var(--text-secondary)',
              minWidth: 40,
              transition: 'color 0.3s ease'
            }}
            >
              <ListItemIcon sx={{
                color: currentSection === item.section ? 'var(--text-cyber)' : 'var(--text-secondary)',
                minWidth: 40,
                transition: 'color 0.3s ease'
              }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={item.text}
                primaryTypographyProps={{
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  transition: 'color 0.3s ease'
                }}
              />
                {currentSection === item.section && (
                  <Box sx={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    bgcolor: 'var(--accent)',
                    animation: 'cyber-pulse 1.5s ease-in-out infinite',
                    boxShadow: '0 0 10px var(--accent-glow)'
                  }} />
                )}
            </ListItem>
          ))}
        </List>

        <Box sx={{ mt: 'auto', p: 3, borderTop: '1px solid var(--glass-border)' }}>
          <Box sx={{
            p: 2,
            borderRadius: 2,
            bgcolor: 'var(--glass)',
            border: '1px solid var(--glass-border)',
            textAlign: 'center'
          }}>
            <Lock sx={{ color: 'var(--secondary)', mb: 1 }} />
            <Typography variant="body2" sx={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
              Advanced AI-Powered Security
            </Typography>
          </Box>
        </Box>
      </Drawer>
    </>
  )
}

export default Nav