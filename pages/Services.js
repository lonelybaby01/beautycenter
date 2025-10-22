import React from 'react';
import { Link } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  Divider,
  Fade,
} from '@mui/material';

const Services = () => {
  const services = [
    {
      id: 'facial-treatment',
      title: 'Facial Treatment',
      description: 'Rejuvenate your skin with our premium facial treatments',
      details: [
        'Deep Cleansing Facial',
        'Anti-Aging Treatment',
        'Hydrating Facial',
        'Acne Treatment',
        'Chemical Peels'
      ],
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3',
      price: 'From $120',
    },
    {
      id: 'hair-styling',
      title: 'Hair Styling',
      description: 'Professional hair styling and treatment services',
      details: [
        'Haircut & Styling',
        'Hair Coloring',
        'Highlights & Lowlights',
        'Hair Treatment',
        'Bridal Hair Styling'
      ],
      image: 'https://images.unsplash.com/photo-1560869713-6d1b9f9b1e1a?ixlib=rb-4.0.3',
      price: 'From $80',
    },
    {
      id: 'spa-massage',
      title: 'Spa & Massage',
      description: 'Relax and unwind with our therapeutic massage services',
      details: [
        'Swedish Massage',
        'Deep Tissue Massage',
        'Hot Stone Therapy',
        'Aromatherapy',
        'Couples Massage'
      ],
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3',
      price: 'From $150',
    },
    {
      id: 'nail-care',
      title: 'Nail Care',
      description: 'Complete nail care services for hands and feet',
      details: [
        'Manicure',
        'Pedicure',
        'Gel Nails',
        'Nail Art',
        'Paraffin Treatment'
      ],
      image: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?ixlib=rb-4.0.3',
      price: 'From $50',
    },
    {
      id: 'makeup-services',
      title: 'Makeup Services',
      description: 'Professional makeup application for any occasion',
      details: [
        'Bridal Makeup',
        'Special Event Makeup',
        'Natural Makeup',
        'Evening Makeup',
        'Makeup Lessons'
      ],
      image: 'https://images.unsplash.com/photo-1560069014-1e3e1b5e8e96?ixlib=rb-4.0.3',
      price: 'From $90',
    },
    {
      id: 'waxing',
      title: 'Waxing',
      description: 'Professional hair removal services',
      details: [
        'Full Body Waxing',
        'Facial Waxing',
        'Brazilian Wax',
        'Leg Waxing',
        'Arm Waxing'
      ],
      image: 'https://images.unsplash.com/photo-1560069014-1e3e1b5e8e96?ixlib=rb-4.0.3',
      price: 'From $40',
    },
  ];

  return (
    <Box sx={{ bgcolor: 'background.default', pt: 12, pb: 8 }}>
      {/* Hero Section */}
      <Box
        sx={{
          bgcolor: 'secondary.main',
          color: 'white',
          py: 8,
          mb: 8,
          position: 'relative',
          '&::after': {
            content: '""',
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '4px',
            background: 'linear-gradient(to right, #E4A853, #c99645)',
          },
        }}
      >
        <Container maxWidth="lg">
          <Typography
            variant="h2"
            component="h1"
            sx={{
              textAlign: 'center',
              fontWeight: 'bold',
              mb: 2,
              fontFamily: 'Playfair Display',
            }}
          >
            Our Services
          </Typography>
          <Typography
            variant="h6"
            sx={{
              textAlign: 'center',
              color: 'rgba(255,255,255,0.8)',
              maxWidth: '800px',
              mx: 'auto',
            }}
          >
            Discover our comprehensive range of beauty and wellness services
          </Typography>
        </Container>
      </Box>

      {/* Services Grid */}
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {services.map((service, index) => (
            <Grid item xs={12} md={6} key={index}>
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
                  <Box sx={{ overflow: 'hidden', height: 300 }}>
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
                  <CardContent sx={{ flexGrow: 1, p: 4 }}>
                    <Typography
                      gutterBottom
                      variant="h4"
                      component="h2"
                      sx={{
                        fontFamily: 'Playfair Display',
                        color: 'primary.main',
                        mb: 2,
                      }}
                    >
                      {service.title}
                    </Typography>
                    <Typography
                      variant="body1"
                      color="text.secondary"
                      sx={{ mb: 3 }}
                    >
                      {service.description}
                    </Typography>
                    <Divider sx={{ mb: 3 }} />
                    <Box sx={{ mb: 3 }}>
                      {service.details.map((detail, idx) => (
                        <Typography
                          key={idx}
                          variant="body1"
                          sx={{
                            mb: 1,
                            color: 'text.primary',
                            display: 'flex',
                            alignItems: 'center',
                            '&:before': {
                              content: '"•"',
                              color: 'primary.main',
                              mr: 2,
                            },
                          }}
                        >
                          {detail}
                        </Typography>
                      ))}
                    </Box>
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        mt: 'auto',
                      }}
                    >
                      <Typography
                        variant="h6"
                        sx={{
                          color: 'primary.main',
                          fontWeight: 'bold',
                        }}
                      >
                        {service.price}
                      </Typography>
                      <Button
                        component={Link}
                        to={`/services/${service.id}`}
                        variant="contained"
                        sx={{
                          bgcolor: 'primary.main',
                          color: 'white',
                          '&:hover': {
                            bgcolor: 'primary.dark',
                          },
                        }}
                      >
                        Learn More
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Fade>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Services; 