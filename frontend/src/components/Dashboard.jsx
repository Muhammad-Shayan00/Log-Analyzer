import { Container, Typography, Grid, Card, CardContent, Box, Chip, Avatar, Divider, Button } from '@mui/material'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from 'recharts'
import { Security, Analytics, Shield, TrendingUp, Warning, CheckCircle, Public, Timeline, ArrowBack } from '@mui/icons-material'

const COLORS = ['#FF8C00', '#FFB84D', '#FF6B00', '#FFA500', '#FF7F00', '#FF9500']

const Dashboard = ({ result, setCurrentSection }) => {
  if (!result) return null

  const overallAttacks = {}
  Object.values(result.endpointData).forEach(ep => {
    Object.entries(ep.attacks).forEach(([type, data]) => {
      overallAttacks[type] = (overallAttacks[type] || 0) + data.count
    })
  })
  const chartData = Object.entries(overallAttacks).map(([type, count]) => ({ name: type, count }))

  const stats = [
    {
      value: result.totalLogs,
      label: 'Total Logs Analyzed',
      icon: <Analytics sx={{ fontSize: 32 }} />,
      color: 'var(--primary)',
      bg: 'rgba(139, 92, 246, 0.1)'
    },
    {
      value: Object.keys(result.endpointData).length,
      label: 'Endpoints Scanned',
      icon: <Public sx={{ fontSize: 32 }} />,
      color: 'var(--secondary)',
      bg: 'rgba(6, 182, 212, 0.1)'
    },
    {
      value: Object.values(overallAttacks).reduce((a, b) => a + b, 0),
      label: 'Threats Detected',
      icon: <Warning sx={{ fontSize: 32 }} />,
      color: 'var(--accent)',
      bg: 'rgba(245, 158, 11, 0.1)'
    },
    {
      value: '99.9%',
      label: 'Detection Accuracy',
      icon: <CheckCircle sx={{ fontSize: 32 }} />,
      color: '#10b981',
      bg: 'rgba(16, 185, 129, 0.1)'
    }
  ]

  return (
     <Box sx={{
       minHeight: '100vh',
       width: '100%',
       background: 'linear-gradient(135deg, #000000 0%, #1a1a1a 50%, #000000 100%)',
       position: 'relative',
       overflow: 'auto',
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

        {/* Header */}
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
            ANALYSIS RESULTS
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
            Threat Analysis
            <br />
            <Box component="span" sx={{ color: '#FF8C00' }}>
              Dashboard
            </Box>
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: 'rgba(255, 255, 255, 0.7)',
              maxWidth: 700,
              mx: 'auto',
              lineHeight: 1.6,
              fontWeight: 400,
              fontSize: { xs: '0.95rem', md: '1.1rem' }
            }}
          >
            Comprehensive security analysis powered by advanced AI algorithms
          </Typography>
        </Box>

        {/* Stats Cards */}
        <Grid container spacing={3} sx={{ mb: 6, justifyContent: 'center' }}>
          {stats.map((stat, index) => (
            <Grid item xs={12} sm={6} md={3} key={stat.label}>
               <Card
                 sx={{
                   borderRadius: 3,
                   bgcolor: 'rgba(255, 255, 255, 0.05)',
                   border: '1px solid rgba(255, 140, 0, 0.2)',
                   backdropFilter: 'blur(20px)',
                   transition: 'all 0.3s ease',
                   position: 'relative',
                   overflow: 'hidden',
                   animation: `slideInLeft 1s ease-out ${0.1 + index * 0.1}s both`,
                   '&:hover': {
                     transform: 'translateY(-4px)',
                     boxShadow: '0 12px 32px rgba(255, 140, 0, 0.2)',
                     bgcolor: 'rgba(255, 255, 255, 0.08)',
                   }
                 }}
              >
                <CardContent sx={{ p: 4, textAlign: 'center' }}>
                  <Box
                    sx={{
                      p: 2,
                      borderRadius: 2,
                      bgcolor: stat.bg,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mb: 3,
                      color: stat.color,
                      boxShadow: `0 4px 16px ${stat.color}20`
                    }}
                  >
                    {stat.icon}
                  </Box>
                   <Typography
                     variant="h3"
                     sx={{
                       fontWeight: 700,
                       mb: 1,
                       color: '#FFFFFF',
                       fontSize: '2rem'
                     }}
                   >
                     {stat.value}
                   </Typography>
                   <Typography
                     variant="body1"
                     sx={{
                       color: 'rgba(255, 255, 255, 0.7)',
                       fontWeight: 500,
                       fontSize: '0.9rem'
                     }}
                   >
                     {stat.label}
                   </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Charts Section */}
        <Grid container spacing={4} sx={{ mb: 6, justifyContent: 'center' }}>
          <Grid item xs={12} md={8}>
             <Card
               sx={{
                 borderRadius: 3,
                 bgcolor: 'rgba(255, 255, 255, 0.05)',
                 border: '1px solid rgba(255, 140, 0, 0.2)',
                 backdropFilter: 'blur(20px)',
                 boxShadow: '0 12px 32px rgba(0,0,0,0.2)',
                 animation: 'slideInLeft 1s ease-out 0.3s both',
                 transition: 'all 0.3s ease',
                 '&:hover': {
                   transform: 'translateY(-4px)',
                   boxShadow: '0 16px 48px rgba(0,0,0,0.3)',
                   bgcolor: 'rgba(255, 255, 255, 0.08)',
                 }
               }}
            >
              <CardContent sx={{ p: 4 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <Timeline sx={{ color: 'var(--primary)', mr: 2, fontSize: 24 }} />
                   <Typography
                     variant="h5"
                     sx={{
                       fontWeight: 600,
                       color: '#FFFFFF',
                       fontSize: '1.3rem'
                     }}
                   >
                     Attack Distribution
                   </Typography>
                </Box>
                <ResponsiveContainer width="100%" height={400}>
                  <AreaChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <defs>
                      <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="var(--primary)" stopOpacity={0.05}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--glass-border)" />
                    <XAxis
                      dataKey="name"
                      stroke="var(--text-muted)"
                      fontSize={12}
                      tick={{ fill: 'var(--text-muted)' }}
                    />
                    <YAxis
                      stroke="var(--text-muted)"
                      fontSize={12}
                      tick={{ fill: 'var(--text-muted)' }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'var(--bg-secondary)',
                        border: '1px solid var(--glass-border)',
                        borderRadius: 8,
                        boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
                        color: 'var(--text-primary)'
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="count"
                      stroke="var(--primary)"
                      fillOpacity={1}
                      fill="url(#areaGradient)"
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
             <Card
               sx={{
                 borderRadius: 3,
                 bgcolor: 'rgba(255, 255, 255, 0.05)',
                 border: '1px solid rgba(255, 140, 0, 0.2)',
                 backdropFilter: 'blur(20px)',
                 boxShadow: '0 12px 32px rgba(0,0,0,0.2)',
                 animation: 'slideInRight 1s ease-out 0.4s both',
                 transition: 'all 0.3s ease',
                 '&:hover': {
                   transform: 'translateY(-4px)',
                   boxShadow: '0 16px 48px rgba(0,0,0,0.3)',
                   bgcolor: 'rgba(255, 255, 255, 0.08)',
                 }
               }}
            >
              <CardContent sx={{ p: 4 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <Shield sx={{ color: 'var(--secondary)', mr: 2, fontSize: 24 }} />
                   <Typography
                     variant="h5"
                     sx={{
                       fontWeight: 600,
                       color: '#FFFFFF',
                       fontSize: '1.3rem'
                     }}
                   >
                     Threat Breakdown
                   </Typography>
                </Box>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="count"
                    >
                      {chartData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                          style={{
                            filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.2))'
                          }}
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'var(--bg-secondary)',
                        border: '1px solid var(--glass-border)',
                        borderRadius: 8,
                        boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
                        color: 'var(--text-primary)'
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>
         </Grid>

         {/* Endpoint Details Section */}
         <Box sx={{ mb: 6 }}>
           <Typography
             variant="h4"
             sx={{
               fontWeight: 700,
               mb: 4,
               color: '#FFFFFF',
               textAlign: 'center',
               fontSize: { xs: '1.8rem', md: '2.2rem' }
             }}
           >
             Endpoint Analysis
           </Typography>
           <Grid container spacing={3}>
             {Object.entries(result.endpointData).map(([endpoint, data]) => (
               <Grid item xs={12} md={6} lg={4} key={endpoint}>
                 <Card
                   sx={{
                     borderRadius: 3,
                     bgcolor: 'rgba(255, 255, 255, 0.05)',
                     border: '1px solid rgba(255, 140, 0, 0.2)',
                     backdropFilter: 'blur(20px)',
                     transition: 'all 0.3s ease',
                     '&:hover': {
                       transform: 'translateY(-4px)',
                       boxShadow: '0 12px 32px rgba(255, 140, 0, 0.2)',
                       bgcolor: 'rgba(255, 255, 255, 0.08)',
                     }
                   }}
                 >
                   <CardContent sx={{ p: 3 }}>
                     <Typography
                       variant="h6"
                       sx={{
                         fontWeight: 600,
                         mb: 2,
                         color: '#FF8C00',
                         fontSize: '1.1rem'
                       }}
                     >
                       {endpoint}
                     </Typography>
                     {Object.entries(data.attacks).map(([attackType, attackData]) => (
                       <Box key={attackType} sx={{ mb: 1 }}>
                         <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                           <Typography sx={{ color: '#FFFFFF', fontSize: '0.9rem' }}>
                             {attackType}
                           </Typography>
                           <Chip
                             label={attackData.count}
                             size="small"
                             sx={{
                               bgcolor: 'rgba(255, 140, 0, 0.2)',
                               color: '#FF8C00',
                               fontWeight: 600
                             }}
                           />
                         </Box>
                         {attackData.details && attackData.details.length > 0 && (
                           <Typography sx={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.8rem', mt: 0.5 }}>
                             {attackData.details.slice(0, 2).join(', ')}{attackData.details.length > 2 ? '...' : ''}
                           </Typography>
                         )}
                       </Box>
                     ))}
                     {Object.keys(data.attacks).length === 0 && (
                       <Typography sx={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.9rem' }}>
                         No threats detected
                       </Typography>
                     )}
                   </CardContent>
                 </Card>
               </Grid>
             ))}
           </Grid>
         </Box>
       </Box>

       <style>{`
         @keyframes float {
           0%, 100% { transform: translateY(0px); }
           50% { transform: translateY(-20px); }
         }
       `}</style>
     </Box>
  )
}

export default Dashboard