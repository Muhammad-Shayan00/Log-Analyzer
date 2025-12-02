import { Container, Typography, Box, Grid, Chip, Card, CardContent, Avatar, Button } from '@mui/material'
import { Security, Analytics, Shield, Public, Psychology, Lock, People, EmojiEvents, ArrowBack } from '@mui/icons-material'

const About = ({ setCurrentSection }) => {
  const team = [
    {
      name: 'Dr. Sarah Chen',
      role: 'AI Research Lead',
      avatar: 'SC',
      expertise: 'Machine Learning & Neural Networks'
    },
    {
      name: 'Marcus Rodriguez',
      role: 'Security Architect',
      avatar: 'MR',
      expertise: 'Cybersecurity & Threat Analysis'
    },
    {
      name: 'Emma Thompson',
      role: 'Data Scientist',
      avatar: 'ET',
      expertise: 'Big Data & Pattern Recognition'
    }
  ]

  const features = [
    { icon: <Psychology />, label: '99.9% Accuracy', desc: 'Military-grade detection precision' },
    { icon: <Shield />, label: 'Real-Time Analysis', desc: 'Instant threat identification' },
    { icon: <Lock />, label: 'OWASP Compliant', desc: 'Industry security standards' },
    { icon: <Public />, label: 'Enterprise Ready', desc: 'Scalable for any organization' }
  ]

  return (
    <Box sx={{
      minHeight: '100vh',
      width: '100%',
      background: 'linear-gradient(135deg, #000000 0%, #1a1a1a 50%, #000000 100%)',
      position: 'relative',
      overflow: 'hidden',
      py: 6,
      px: { xs: 2, sm: 4, md: 8 }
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

      <Box sx={{ position: 'relative', zIndex: 1, maxWidth: '1400px', mx: 'auto' }}>
        {/* Back Button */}
        <Button
          onClick={() => setCurrentSection('home')}
          sx={{
            mb: 4,
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            px: 3,
            py: 1.5,
            borderRadius: 2,
            background: 'linear-gradient(135deg, rgba(255, 140, 0, 0.1) 0%, rgba(0, 0, 0, 0.3) 100%)',
            border: '1px solid rgba(255, 140, 0, 0.3)',
            color: '#FF8C00',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            transition: 'all 0.3s ease',
            '&:hover': {
              borderColor: '#FF8C00',
              background: 'linear-gradient(135deg, rgba(255, 140, 0, 0.15) 0%, rgba(0, 0, 0, 0.4) 100%)',
              boxShadow: '0 10px 30px rgba(255, 140, 0, 0.2)'
            }
          }}
        >
          <ArrowBack sx={{ fontSize: '1.2rem' }} />
          Back to Home
        </Button>

        {/* Hero Section */}
        <Box sx={{ textAlign: 'center', mb: 8, animation: 'fadeInUp 1s ease-out' }}>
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
            ABOUT US
          </Typography>
          <Typography
            variant="h2"
            component="h1"
            sx={{
              fontWeight: 800,
              mb: 3,
              color: '#FFFFFF',
              fontSize: { xs: '2.2rem', md: '3rem' },
              lineHeight: 1.2,
              textShadow: '0 0 20px rgba(255, 140, 0, 0.3)'
            }}
          >
            CyberGuard AI
            <br />
            <Box component="span" sx={{ color: '#FF8C00' }}>
              Revolutionizing Security
            </Box>
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: 'rgba(255, 255, 255, 0.7)',
              maxWidth: 700,
              mx: 'auto',
              lineHeight: 1.6,
              fontSize: { xs: '0.95rem', md: '1.1rem' }
            }}
          >
            Cutting-edge AI technology making advanced threat detection accessible to organizations of all sizes.
          </Typography>
        </Box>

        {/* Story Section */}
        <Grid container spacing={6} sx={{ mb: 8, alignItems: 'center' }}>
          <Grid item xs={12} md={6}>
            <Box sx={{ animation: 'slideInLeft 1s ease-out' }}>
              <Typography
                variant="h3"
          sx={{
            fontWeight: 600,
            mb: 6,
            color: 'var(--text-primary)',
            animation: 'fadeInUp 1s ease-out'
          }}
        >
          Why Choose CyberGuard?
        </Typography>

        <Grid container spacing={3} sx={{ justifyContent: 'center' }}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={3} key={feature.label}>
              <Card
                sx={{
                  borderRadius: 3,
                  bgcolor: 'var(--bg-card)',
                  border: '1px solid var(--glass-border)',
                  backdropFilter: 'blur(20px)',
                  textAlign: 'center',
                  p: 3,
                  height: '100%',
                  transition: 'all 0.3s ease',
                  animation: `fadeInUp 1s ease-out ${0.2 + index * 0.1}s both`,
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 12px 32px rgba(99, 102, 241, 0.15)',
                    bgcolor: 'var(--glass-hover)',
                  }
                }}
              >
                <Box
                  sx={{
                    color: 'var(--primary)',
                    mb: 2,
                    fontSize: 40,
                    display: 'flex',
                    justifyContent: 'center'
                  }}
                >
                  {feature.icon}
                </Box>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    mb: 1,
                    fontSize: '1.1rem'
                  }}
                >
                  {feature.label}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: 'var(--text-secondary)',
                    lineHeight: 1.5,
                    fontSize: '0.9rem'
                  }}
                >
                  {feature.desc}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Team Section */}
      <Box sx={{ animation: 'fadeInUp 1s ease-out' }}>
        <Typography
          variant="h3"
          align="center"
          sx={{
            fontWeight: 600,
            mb: 6,
            color: 'var(--text-primary)'
          }}
        >
          Meet Our Team
        </Typography>

        <Grid container spacing={4} sx={{ justifyContent: 'center' }}>
          {team.map((member, index) => (
            <Grid item xs={12} md={4} key={member.name}>
              <Card
                sx={{
                  borderRadius: 3,
                  bgcolor: 'var(--bg-card)',
                  border: '1px solid var(--glass-border)',
                  backdropFilter: 'blur(20px)',
                  textAlign: 'center',
                  p: 4,
                  transition: 'all 0.3s ease',
                  animation: `slideInLeft 1s ease-out ${0.2 + index * 0.2}s both`,
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 12px 32px rgba(99, 102, 241, 0.15)',
                    bgcolor: 'var(--glass-hover)',
                  }
                }}
              >
                <Avatar
                  sx={{
                    width: 70,
                    height: 70,
                    bgcolor: 'var(--primary)',
                    fontSize: '1.5rem',
                    fontWeight: 600,
                    mx: 'auto',
                    mb: 3
                  }}
                >
                  {member.avatar}
                </Avatar>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    mb: 1,
                    fontSize: '1.2rem'
                  }}
                >
                  {member.name}
                </Typography>
                <Typography
                  variant="subtitle1"
                  sx={{
                    color: 'var(--primary)',
                    fontWeight: 500,
                    mb: 2,
                    fontSize: '0.95rem'
                  }}
                >
                  {member.role}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: 'var(--text-secondary)',
                    lineHeight: 1.5,
                    fontSize: '0.9rem'
                  }}
                >
                  {member.expertise}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  )
}

export default About