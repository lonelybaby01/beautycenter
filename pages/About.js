import React from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Avatar,
  Divider,
  Fade,
  Card,
  CardContent,
  CardMedia,
} from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import SpaIcon from '@mui/icons-material/Spa';
import BrushIcon from '@mui/icons-material/Brush';
import FavoriteIcon from '@mui/icons-material/Favorite';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import PeopleIcon from '@mui/icons-material/People';

const About = () => {
  const teamMembers = [
    {
      name: 'Sarah Johnson',
      role: 'Owner & Lead Stylist',
      bio: 'With over 15 years of experience in the beauty industry, Sarah founded HH Beauty Salon with a vision to provide premium beauty services in a luxurious environment.',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3',
    },
    {
      name: 'Michael Chen',
      role: 'Senior Hair Stylist',
      bio: 'Michael specializes in cutting-edge hair coloring techniques and has trained with some of the industry\'s leading experts. His attention to detail and creativity make him a favorite among clients.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3',
    },
    {
      name: 'Emily Rodriguez',
      role: 'Esthetician',
      bio: 'Emily is certified in advanced skincare treatments and has a passion for helping clients achieve their best skin. Her gentle approach and extensive knowledge make her treatments both effective and relaxing.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3',
    },
    {
      name: 'David Kim',
      role: 'Massage Therapist',
      bio: 'David brings a holistic approach to massage therapy, combining various techniques to address both physical and mental well-being. His therapeutic touch helps clients relax and rejuvenate.',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3',
    },
  ];

  const values = [
    {
      icon: <StarIcon fontSize="large" />,
      title: 'Excellence',
      description: 'We strive for excellence in every service we provide, ensuring the highest quality experience for our clients.',
    },
    {
      icon: <SpaIcon fontSize="large" />,
      title: 'Wellness',
      description: 'We believe in promoting overall wellness, not just beauty, through our comprehensive range of services.',
    },
    {
      icon: <BrushIcon fontSize="large" />,
      title: 'Creativity',
      description: 'Our team brings creativity and innovation to every service, helping clients express their unique style.',
    },
    {
      icon: <FavoriteIcon fontSize="large" />,
      title: 'Care',
      description: 'We care deeply about our clients\' satisfaction and well-being, providing personalized attention to each individual.',
    },
  ];

  const achievements = [
    {
      icon: <EmojiEventsIcon fontSize="large" />,
      title: 'Best Beauty Salon 2023',
      description: 'Awarded by the City Beauty Association for outstanding service and customer satisfaction.',
    },
    {
      icon: <PeopleIcon fontSize="large" />,
      title: '10,000+ Happy Clients',
      description: 'We have served over 10,000 satisfied clients since our establishment in 2015.',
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
            About Us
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
            Learn about our story, our team, and our commitment to beauty and wellness
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg">
        {/* Our Story Section */}
        <Grid container spacing={6} sx={{ mb: 8 }}>
          <Grid item xs={12} md={6}>
            <Fade in timeout={1000}>
              <Paper
                elevation={3}
                sx={{
                  p: 4,
                  borderRadius: '15px',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                  height: '100%',
                }}
              >
                <Typography
                  variant="h4"
                  component="h2"
                  sx={{
                    fontFamily: 'Playfair Display',
                    color: 'primary.main',
                    mb: 3,
                  }}
                >
                  Our Story
                </Typography>
                <Typography variant="body1" paragraph>
                  HH Beauty Salon was founded in 2015 with a simple mission: to provide premium beauty and wellness services in a luxurious, relaxing environment. What started as a small salon with just a few services has grown into a comprehensive beauty center offering a wide range of treatments for hair, skin, nails, and body.
                </Typography>
                <Typography variant="body1" paragraph>
                  Our founder, Sarah Johnson, brought her passion for beauty and wellness to create a space where clients could not only enhance their appearance but also relax and rejuvenate. Over the years, we have expanded our team of skilled professionals, each bringing their expertise and creativity to our services.
                </Typography>
                <Typography variant="body1">
                  Today, HH Beauty Salon is known for its commitment to excellence, personalized service, and attention to detail. We continue to evolve and innovate, staying at the forefront of beauty and wellness trends while maintaining our core values of quality, care, and client satisfaction.
                </Typography>
              </Paper>
            </Fade>
          </Grid>
          <Grid item xs={12} md={6}>
            <Fade in timeout={1000} style={{ transitionDelay: '200ms' }}>
              <Paper
                elevation={3}
                sx={{
                  borderRadius: '15px',
                  overflow: 'hidden',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                  height: '100%',
                }}
              >
                <Box
                  component="img"
                  src="https://images.unsplash.com/photo-1569925393446-173c5e9b6a8f?ixlib=rb-4.0.3"
                  alt="HH Beauty Salon Interior"
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
              </Paper>
            </Fade>
          </Grid>
        </Grid>

        {/* Our Values Section */}
        <Box sx={{ mb: 8 }}>
          <Typography
            variant="h4"
            component="h2"
            sx={{
              textAlign: 'center',
              fontFamily: 'Playfair Display',
              color: 'primary.main',
              mb: 4,
            }}
          >
            Our Values
          </Typography>
          <Grid container spacing={4}>
            {values.map((value, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Fade in timeout={1000} style={{ transitionDelay: `${index * 200}ms` }}>
                  <Paper
                    elevation={3}
                    sx={{
                      p: 3,
                      borderRadius: '15px',
                      boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      textAlign: 'center',
                    }}
                  >
                    <Box
                      sx={{
                        color: 'primary.main',
                        mb: 2,
                      }}
                    >
                      {value.icon}
                    </Box>
                    <Typography
                      variant="h6"
                      component="h3"
                      sx={{
                        mb: 1,
                        fontWeight: 'bold',
                      }}
                    >
                      {value.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {value.description}
                    </Typography>
                  </Paper>
                </Fade>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Our Team Section */}
        <Box sx={{ mb: 8 }}>
          <Typography
            variant="h4"
            component="h2"
            sx={{
              textAlign: 'center',
              fontFamily: 'Playfair Display',
              color: 'primary.main',
              mb: 4,
            }}
          >
            Our Team
          </Typography>
          <Grid container spacing={4}>
            {teamMembers.map((member, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Fade in timeout={1000} style={{ transitionDelay: `${index * 200}ms` }}>
                  <Card
                    sx={{
                      borderRadius: '15px',
                      overflow: 'hidden',
                      boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                  >
                    <CardMedia
                      component="img"
                      height="300"
                      image={member.image}
                      alt={member.name}
                    />
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Typography
                        gutterBottom
                        variant="h6"
                        component="h3"
                        sx={{
                          fontWeight: 'bold',
                        }}
                      >
                        {member.name}
                      </Typography>
                      <Typography
                        variant="subtitle1"
                        color="primary.main"
                        sx={{ mb: 2 }}
                      >
                        {member.role}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {member.bio}
                      </Typography>
                    </CardContent>
                  </Card>
                </Fade>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Achievements Section */}
        <Box>
          <Typography
            variant="h4"
            component="h2"
            sx={{
              textAlign: 'center',
              fontFamily: 'Playfair Display',
              color: 'primary.main',
              mb: 4,
            }}
          >
            Our Achievements
          </Typography>
          <Grid container spacing={4}>
            {achievements.map((achievement, index) => (
              <Grid item xs={12} md={6} key={index}>
                <Fade in timeout={1000} style={{ transitionDelay: `${index * 200}ms` }}>
                  <Paper
                    elevation={3}
                    sx={{
                      p: 4,
                      borderRadius: '15px',
                      boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    <Box
                      sx={{
                        color: 'primary.main',
                        mr: 3,
                      }}
                    >
                      {achievement.icon}
                    </Box>
                    <Box>
                      <Typography
                        variant="h6"
                        component="h3"
                        sx={{
                          fontWeight: 'bold',
                          mb: 1,
                        }}
                      >
                        {achievement.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {achievement.description}
                      </Typography>
                    </Box>
                  </Paper>
                </Fade>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default About; 