import React, { useState, useEffect } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Box,
  useTheme,
  useMediaQuery,
  Container,
  Stack,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import PersonIcon from '@mui/icons-material/Person';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import { Link } from 'react-router-dom';
import Logo from './Logo';

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolled]);

  const menuItems = [
    { text: 'HOME', path: '/' },
    { text: 'ABOUT', path: '/about' },
    { text: 'SERVICES', path: '/services' },
    { text: 'OUR WORK', path: '/gallery' },
    { text: 'CONTACT', path: '/contact' },
  ];

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <List sx={{ width: 250, pt: 2, bgcolor: '#1a1a1a' }}>
      {menuItems.map((item) => (
        <ListItem 
          button 
          component={Link} 
          to={item.path} 
          key={item.text}
          sx={{
            '&:hover': {
              backgroundColor: 'rgba(228, 168, 83, 0.1)',
            },
          }}
        >
          <ListItemText 
            primary={item.text} 
            sx={{
              '& .MuiTypography-root': {
                color: '#E4A853',
                fontSize: '0.9rem',
                letterSpacing: '1px',
              },
            }}
          />
        </ListItem>
      ))}
      <Box sx={{ px: 2, py: 2, display: 'flex', flexDirection: 'column', gap: 1 }}>
        <Button
          component={Link}
          to="/login"
          startIcon={<PersonIcon />}
          fullWidth
          sx={{
            color: '#E4A853',
            textTransform: 'none',
            justifyContent: 'flex-start',
            '&:hover': {
              backgroundColor: 'rgba(228, 168, 83, 0.1)',
            },
          }}
        >
          Login
        </Button>
        <Button
          component={Link}
          to="/register"
          startIcon={<PersonAddIcon />}
          fullWidth
          sx={{
            color: '#E4A853',
            textTransform: 'none',
            justifyContent: 'flex-start',
            '&:hover': {
              backgroundColor: 'rgba(228, 168, 83, 0.1)',
            },
          }}
        >
          Register
        </Button>
      </Box>
    </List>
  );

  return (
    <>
      <AppBar 
        position="fixed" 
        sx={{ 
          bgcolor: 'transparent',
          boxShadow: 'none',
        }}
      >
        {/* Top bar with contact info */}
        <Box sx={{ bgcolor: 'rgba(26, 26, 26, 0.9)', py: 1.5 }}>
          <Container maxWidth="lg">
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
            >
              <Box />
              {!isMobile && (
                <Stack direction="row" spacing={3}>
                  <Box sx={{ display: 'flex', alignItems: 'center', color: '#E4A853' }}>
                  </Box>
                </Stack>
              )}
            </Stack>
          </Container>
        </Box>

        {/* Main navigation */}
        <Box sx={{ bgcolor: 'rgba(0, 0, 0, 0.85)' }}>
          <Container maxWidth="lg">
            <Toolbar sx={{ py: 1, display: 'flex', justifyContent: 'space-between' }}>
              <Box
                component={Link}
                to="/"
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  textDecoration: 'none',
                  marginLeft: '-2rem',
                  paddingLeft: 0
                }}
              >
                <Logo height={70} />
              </Box>
              {isMobile ? (
                <IconButton
                  color="inherit"
                  aria-label="open drawer"
                  edge="start"
                  onClick={handleDrawerToggle}
                  sx={{ color: '#E4A853' }}
                >
                  <MenuIcon />
                </IconButton>
              ) : (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    {menuItems.map((item) => (
                      <Button
                        key={item.text}
                        component={Link}
                        to={item.path}
                        sx={{
                          color: 'white',
                          fontSize: '0.9rem',
                          letterSpacing: '1px',
                          position: 'relative',
                          px: 1,
                          '&::after': {
                            content: '""',
                            position: 'absolute',
                            width: '0%',
                            height: '2px',
                            bottom: 0,
                            left: '50%',
                            transform: 'translateX(-50%)',
                            backgroundColor: '#E4A853',
                            transition: 'width 0.3s ease-in-out',
                          },
                          '&:hover': {
                            backgroundColor: 'transparent',
                            color: '#E4A853',
                            '&::after': {
                              width: '100%',
                            },
                          },
                        }}
                      >
                        {item.text}
                      </Button>
                    ))}
                  </Box>
                  <Box sx={{ display: 'flex', gap: 1, ml: 1 }}>
                    <Button
                      component={Link}
                      to="/login"
                      startIcon={<PersonIcon />}
                      sx={{
                        color: '#E4A853',
                        textTransform: 'none',
                        fontSize: '0.9rem',
                        px: 1,
                        '&:hover': {
                          backgroundColor: 'rgba(228, 168, 83, 0.1)',
                        },
                      }}
                    >
                      Login
                    </Button>
                    <Button
                      component={Link}
                      to="/register"
                      startIcon={<PersonAddIcon />}
                      sx={{
                        color: '#E4A853',
                        textTransform: 'none',
                        fontSize: '0.9rem',
                        px: 1,
                        '&:hover': {
                          backgroundColor: 'rgba(228, 168, 83, 0.1)',
                        },
                      }}
                    >
                      Register
                    </Button>
                  </Box>
                </Box>
              )}
            </Toolbar>
          </Container>
        </Box>
      </AppBar>

      <Drawer
        variant="temporary"
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true,
        }}
        PaperProps={{
          sx: {
            backgroundColor: '#1a1a1a',
          },
        }}
      >
        {drawer}
      </Drawer>

      {/* Spacer to prevent content from hiding under the fixed AppBar */}
      <Toolbar />
      <Toolbar />
    </>
  );
};

export default Navbar; 