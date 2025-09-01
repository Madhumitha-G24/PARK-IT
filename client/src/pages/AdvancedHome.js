import React from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardMedia,
  useTheme,
  useMediaQuery,
  Paper,
  Chip,
} from '@mui/material';
import {
  DirectionsCar as CarIcon,
  LocationOn as LocationIcon,
  AccessTime as TimeIcon,
  Payment as PaymentIcon,
  Security as SecurityIcon,
  Speed as SpeedIcon,
  TrendingUp as TrendingIcon,
  Star as StarIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const AdvancedHome = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();

  const features = [
    {
      icon: <LocationIcon sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'Smart Location',
      description: 'Find parking spots near your destination with real-time availability',
    },
    {
      icon: <TimeIcon sx={{ fontSize: 40, color: 'secondary.main' }} />,
      title: 'Instant Booking',
      description: 'Book your parking space in seconds with our streamlined process',
    },
    {
      icon: <PaymentIcon sx={{ fontSize: 40, color: 'success.main' }} />,
      title: 'Secure Payments',
      description: 'Multiple payment options with bank-grade security',
    },
    {
      icon: <SecurityIcon sx={{ fontSize: 40, color: 'warning.main' }} />,
      title: '24/7 Support',
      description: 'Round-the-clock customer support for all your needs',
    },
  ];

  const stats = [
    { number: '50K+', label: 'Happy Users' },
    { number: '100+', label: 'Cities Covered' },
    { number: '99.9%', label: 'Uptime' },
    { number: '4.8★', label: 'Rating' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Hero Section */}
      <Box
        sx={{
          position: 'relative',
          overflow: 'hidden',
          backgroundImage: 'url(https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=1600&auto=format&fit=crop)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Overlay */}
        <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.35) 100%)' }} />

        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Box sx={{ py: { xs: 8, md: 12 }, display: 'flex', justifyContent: 'center' }}>
            <Paper elevation={0} sx={{
              px: { xs: 3, md: 6 },
              py: { xs: 3, md: 5 },
              borderRadius: 4,
              maxWidth: 820,
              width: '100%',
              backdropFilter: 'blur(10px)',
              backgroundColor: 'rgba(255,255,255,0.15)',
              border: '1px solid rgba(255,255,255,0.25)'
            }}>
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                <Typography variant="h1" sx={{ fontSize: { xs: '2rem', md: '3.25rem' }, fontWeight: 800, mb: 1, color: '#fff' }}>
                  Find Parking Made
                  <Box component="span" sx={{ color: '#c3e7ff', display: 'block' }}>Simple & Smart</Box>
                </Typography>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.15 }}>
                <Typography variant="h5" sx={{ mb: 3, opacity: 0.95, color: 'rgba(255,255,255,0.92)' }}>
                  Discover and book parking spots across India. Save time, money, and stress with our intelligent parking solution.
                </Typography>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}>
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                  <Button variant="contained" size="large" onClick={() => navigate('/booking')} sx={{ px: 3.5 }}>Book Now</Button>
                  <Button variant="outlined" size="large" onClick={() => navigate('/map')} sx={{ color: '#fff', borderColor: 'rgba(255,255,255,0.6)', '&:hover': { borderColor: '#fff', backgroundColor: 'rgba(255,255,255,0.08)' } }}>View Map</Button>
                </Box>
              </motion.div>
            </Paper>
          </Box>
        </Container>
      </Box>

      {/* Stats Section */}
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <Grid container spacing={3} justifyContent="center">
            {stats.map((stat, index) => (
              <Grid item xs={6} md={3} key={index}>
                <motion.div variants={itemVariants}>
                  <Paper elevation={0} sx={{ p: 3, textAlign: 'center', bgcolor: 'background.paper', borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
                    <Typography variant="h3" color="primary" sx={{ fontWeight: 700, mb: 1 }}>{stat.number}</Typography>
                    <Typography variant="body2" color="text.secondary">{stat.label}</Typography>
                  </Paper>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </motion.div>
      </Container>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography variant="h2" sx={{ mb: 2, fontWeight: 700 }}>
              Why Choose ParkIT?
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ maxWidth: '600px', mx: 'auto' }}>
              Experience the future of parking with our cutting-edge features and user-friendly interface
            </Typography>
          </Box>
        </motion.div>

        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <Grid container spacing={4}>
            {features.map((feature, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <motion.div variants={itemVariants}>
                  <Card elevation={0} sx={{ height: '100%', textAlign: 'center', p: 3, borderRadius: 3, border: '1px solid', borderColor: 'divider', transition: 'all 0.3s ease', '&:hover': { transform: 'translateY(-8px)', boxShadow: '0 20px 40px rgba(0,0,0,0.08)' } }}>
                    <Box sx={{ mb: 2 }}>{feature.icon}</Box>
                    <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>{feature.title}</Typography>
                    <Typography variant="body2" color="text.secondary">{feature.description}</Typography>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </motion.div>
      </Container>

      {/* CTA Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
          <Paper elevation={0} sx={{ p: { xs: 4, md: 6 }, textAlign: 'center', background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: 'white', borderRadius: 4, position: 'relative', overflow: 'hidden' }}>
            <Box sx={{ position: 'relative', zIndex: 1 }}>
              <Typography variant="h3" sx={{ mb: 2, fontWeight: 700 }}>
                Ready to Get Started?
              </Typography>
              <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
                Join thousands of users who have already simplified their parking experience
              </Typography>
              <Button variant="contained" size="large" onClick={() => navigate('/booking')} sx={{ bgcolor: 'white', color: 'primary.main', px: 6, py: 1.5, fontSize: '1.1rem', fontWeight: 600, '&:hover': { bgcolor: 'grey.100', transform: 'translateY(-2px)' } }}>
                Start Booking Now
              </Button>
            </Box>
          </Paper>
        </motion.div>
      </Container>
    </Box>
  );
};

export default AdvancedHome;


