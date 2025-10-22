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
  Fade,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { motion } from 'framer-motion';
import Footer from '../components/Footer';

const MotionBox = motion(Box);

const Home = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const services = [
    {
      title: 'Facial Treatment',
      description: 'Rejuvenate your skin with our premium facial treatments',
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3',
      price: 'From $120',
    },
    {
      title: 'Hair Styling',
      description: 'Professional hair styling and treatment services',
      image: 'https://images.unsplash.com/photo-1560869713-6d1b9f9b1e1a?ixlib=rb-4.0.3',
      price: 'From $80',
    },
    {
      title: 'Spa & Massage',
      description: 'Relax and unwind with our therapeutic massage services',
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3',
      price: 'From $150',
    },
  ];

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          minHeight: '100vh',
          background: 'linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url("https://img.freepik.com/premium-photo/interior-design-modern-hair-salon-with-black-gold-accents_1022970-44660.jpg?w=360")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          alignItems: 'center',
          color: 'white',
          pt: { xs: 8, md: 12 },
          pb: { xs: 6, md: 8 },
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <MotionBox
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    color: '#E4A853',
                    mb: 2,
                    letterSpacing: '1px',
                  }}
                >
                  Experienced hair stylists
                </Typography>
                <Typography
                  variant={isMobile ? 'h3' : 'h2'}
                  component="h1"
                  sx={{
                    fontWeight: 'bold',
                    mb: 3,
                    letterSpacing: '1px',
                    lineHeight: 1.2,
                  }}
                >
                  Enjoy Professional
                  <br />
                  Beauty Services!
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    mb: 4,
                    opacity: 0.9,
                    maxWidth: '600px',
                    lineHeight: 1.6,
                  }}
                >
                  Providing expert skin care advice & beauty services using
                  natural products to cater for any skin.
                </Typography>
                <Button
                  variant="contained"
                  size="large"
                  sx={{
                    bgcolor: '#E4A853',
                    color: 'white',
                    px: 4,
                    py: 1.5,
                    borderRadius: '4px',
                    '&:hover': {
                      bgcolor: '#c99645',
                    },
                  }}
                >
                  Book Now
                </Button>

                {/* Slider dots */}
                <Box sx={{ mt: 6, display: 'flex', gap: 1 }}>
                  {[1, 2, 3].map((dot) => (
                    <Box
                      key={dot}
                      sx={{
                        width: 30,
                        height: 4,
                        bgcolor: dot === 3 ? '#E4A853' : 'rgba(255,255,255,0.3)',
                        borderRadius: '2px',
                      }}
                    />
                  ))}
                </Box>
              </MotionBox>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Services Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography
          variant="h3"
          component="h2"
          sx={{
            textAlign: 'center',
            mb: 8,
            fontFamily: 'Playfair Display',
            color: 'primary.main',
            position: 'relative',
            '&::after': {
              content: '""',
              position: 'absolute',
              bottom: -15,
              left: '50%',
              transform: 'translateX(-50%)',
              width: '60px',
              height: '3px',
              backgroundColor: 'primary.main',
            },
          }}
        >
          Our Services
        </Typography>
        <Grid container spacing={4}>
          {services.map((service, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Fade in timeout={1000} style={{ transitionDelay: `${index * 200}ms` }}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    borderRadius: '15px',
                    overflow: 'hidden',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                    '&:hover': {
                      transform: 'translateY(-10px)',
                      boxShadow: '0 8px 30px rgba(0,0,0,0.15)',
                      '& .MuiCardMedia-root': {
                        transform: 'scale(1.1)',
                      },
                    },
                    transition: 'all 0.3s ease-in-out',
                  }}
                >
                  <Box sx={{ overflow: 'hidden' }}>
                    <CardMedia
                      component="img"
                      height="300"
                      image={service.image}
                      alt={service.title}
                      sx={{
                        transition: 'transform 0.5s ease-in-out',
                      }}
                    />
                  </Box>
                  <CardContent>
                    <Typography
                      gutterBottom
                      variant="h5"
                      component="h3"
                      sx={{ 
                        fontFamily: 'Playfair Display',
                        color: 'primary.main',
                        mb: 1,
                      }}
                    >
                      {service.title}
                    </Typography>
                    <Typography 
                      variant="body1" 
                      color="text.secondary"
                      sx={{ mb: 2 }}
                    >
                      {service.description}
                    </Typography>
                    <Typography
                      variant="h6"
                      sx={{
                        color: 'primary.main',
                        fontWeight: 'bold',
                      }}
                    >
                      {service.price}
                    </Typography>
                  </CardContent>
                </Card>
              </Fade>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* About Section */}
      <Box
        id="about"
        sx={{
          py: 6,
          bgcolor: '#1a1a1a',
          color: 'white',
          scrollMarginTop: '64px',
        }}
      >
        <Container maxWidth="md">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={5}>
              <Box
                component="img"
                src="https://img.freepik.com/premium-photo/interior-design-modern-hair-salon-with-black-gold-accents_1022970-44660.jpg?w=360"
                alt="HH Beauty Salon Interior"
                sx={{
                  width: '100%',
                  height: 'auto',
                  borderRadius: 2,
                  boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                }}
              />
            </Grid>
            <Grid item xs={12} md={7}>
              <Typography 
                variant="h4" 
                sx={{ 
                  mb: 2,
                  color: '#E4A853',
                  fontWeight: 'bold',
                  fontFamily: 'Playfair Display',
                }}
              >
                About HH Beauty Salon
              </Typography>
              <Typography 
                variant="body1" 
                sx={{ 
                  color: 'rgba(255,255,255,0.9)',
                  fontSize: '1rem',
                  lineHeight: 1.6,
                  mb: 0
                }}
              >
                Experience luxury beauty services at our salon. We provide professional care with attention to detail and customer satisfaction. Our team of skilled professionals is dedicated to enhancing your natural beauty and ensuring a relaxing experience.
              </Typography>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Footer */}
      <Footer />
    </Box>
  );
};

export default Home; 