import React from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  IconButton,
  Stack,
} from '@mui/material';
import { Link } from 'react-router-dom';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';

const Footer = () => {
  return (
    <Box
      sx={{
        bgcolor: '#1a1a1a',
        color: 'white',
        pt: 8,
        pb: 6,
        mt: 'auto',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Contact Information */}
          <Grid item xs={12} md={4}>
            <Typography
              variant="h6"
              sx={{
                color: '#E4A853',
                fontWeight: 'bold',
                mb: 3,
                fontFamily: 'Playfair Display',
              }}
            >
              Contact Information
            </Typography>
            <Stack spacing={2}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <LocationOnIcon sx={{ color: '#E4A853' }} />
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                  123 Beauty Street, New York, NY 10001
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <PhoneIcon sx={{ color: '#E4A853' }} />
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                  +1 (555) 123-4567
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <EmailIcon sx={{ color: '#E4A853' }} />
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                  info@hhbeauty.com
                </Typography>
              </Box>
            </Stack>
          </Grid>

          {/* Working Hours */}
          <Grid item xs={12} md={4}>
            <Typography
              variant="h6"
              sx={{
                color: '#E4A853',
                fontWeight: 'bold',
                mb: 3,
                fontFamily: 'Playfair Display',
              }}
            >
              Working Hours
            </Typography>
            <Stack spacing={1}>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                Monday - Friday: 9:00 AM - 8:00 PM
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                Saturday: 9:00 AM - 6:00 PM
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                Sunday: 10:00 AM - 4:00 PM
              </Typography>
            </Stack>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} md={4}>
            <Typography
              variant="h6"
              sx={{
                color: '#E4A853',
                fontWeight: 'bold',
                mb: 3,
                fontFamily: 'Playfair Display',
              }}
            >
              Quick Links
            </Typography>
            <Stack spacing={1}>
              <Box
                component="a"
                onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}
                sx={{
                  color: 'rgba(255,255,255,0.8)',
                  textDecoration: 'none',
                  cursor: 'pointer',
                  '&:hover': { color: '#E4A853' },
                }}
              >
                About Us
              </Box>
              <Box
                component="a"
                onClick={() => document.getElementById('services').scrollIntoView({ behavior: 'smooth' })}
                sx={{
                  color: 'rgba(255,255,255,0.8)',
                  textDecoration: 'none',
                  cursor: 'pointer',
                  '&:hover': { color: '#E4A853' },
                }}
              >
                Services
              </Box>
              <Box
                component="a"
                onClick={() => document.getElementById('our-work').scrollIntoView({ behavior: 'smooth' })}
                sx={{
                  color: 'rgba(255,255,255,0.8)',
                  textDecoration: 'none',
                  cursor: 'pointer',
                  '&:hover': { color: '#E4A853' },
                }}
              >
                Our Work
              </Box>
              <Link
                to="/login"
                style={{ textDecoration: 'none' }}
              >
                <Box
                  sx={{
                    color: 'rgba(255,255,255,0.8)',
                    '&:hover': { color: '#E4A853' },
                  }}
                >
                  Login
                </Box>
              </Link>
              <Link
                to="/register"
                style={{ textDecoration: 'none' }}
              >
                <Box
                  sx={{
                    color: 'rgba(255,255,255,0.8)',
                    '&:hover': { color: '#E4A853' },
                  }}
                >
                  Register
                </Box>
              </Link>
            </Stack>
          </Grid>
        </Grid>

        {/* Social Media Icons */}
        <Box sx={{ mt: 6, textAlign: 'center' }}>
          <Stack
            direction="row"
            spacing={2}
            justifyContent="center"
            sx={{ mb: 3 }}
          >
            <IconButton
              sx={{
                color: '#E4A853',
                '&:hover': { bgcolor: 'rgba(228, 168, 83, 0.1)' },
              }}
            >
              <FacebookIcon />
            </IconButton>
            <IconButton
              sx={{
                color: '#E4A853',
                '&:hover': { bgcolor: 'rgba(228, 168, 83, 0.1)' },
              }}
            >
              <InstagramIcon />
            </IconButton>
            <IconButton
              sx={{
                color: '#E4A853',
                '&:hover': { bgcolor: 'rgba(228, 168, 83, 0.1)' },
              }}
            >
              <TwitterIcon />
            </IconButton>
          </Stack>

          {/* Copyright */}
          <Typography
            variant="body2"
            sx={{ color: 'rgba(255,255,255,0.6)', mt: 2 }}
          >
            © {new Date().getFullYear()} HH Beauty Salon. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer; 