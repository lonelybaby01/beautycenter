import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Grid,
  Button,
  Divider,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Fade,
  Rating,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import PersonIcon from '@mui/icons-material/Person';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';

const ServiceDetail = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState(null);
  const [openBooking, setOpenBooking] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    notes: '',
  });

  // Sample services data - in a real app, this would come from an API
  const servicesData = [
    {
      id: 'facial-treatment',
      title: 'Facial Treatment',
      description: 'Rejuvenate your skin with our premium facial treatments',
      longDescription: 'Our facial treatments are designed to address your specific skin concerns. Using high-quality products and advanced techniques, our estheticians will help you achieve radiant, healthy-looking skin. Each treatment is customized to your skin type and concerns.',
      details: [
        'Deep Cleansing Facial',
        'Anti-Aging Treatment',
        'Hydrating Facial',
        'Acne Treatment',
        'Chemical Peels'
      ],
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3',
      price: 'From $120',
      duration: '60-90 minutes',
      benefits: [
        'Improved skin texture and tone',
        'Reduced appearance of fine lines and wrinkles',
        'Deep cleansing of pores',
        'Increased hydration and moisture',
        'Relaxation and stress relief'
      ],
      reviews: [
        { name: 'Sarah J.', rating: 5, comment: 'Amazing facial treatment! My skin feels so refreshed and glowing.' },
        { name: 'Michael T.', rating: 4, comment: 'Great service, very relaxing. Will definitely come back.' },
        { name: 'Emily R.', rating: 5, comment: 'The best facial I\'ve ever had. The esthetician was very knowledgeable.' }
      ]
    },
    {
      id: 'hair-styling',
      title: 'Hair Styling',
      description: 'Professional hair styling and treatment services',
      longDescription: 'Our hair styling services cater to all hair types and styles. Whether you\'re looking for a simple trim, a complete transformation, or special occasion styling, our experienced stylists will help you achieve the look you desire. We use premium products that are gentle on your hair and scalp.',
      details: [
        'Haircut & Styling',
        'Hair Coloring',
        'Highlights & Lowlights',
        'Hair Treatment',
        'Bridal Hair Styling'
      ],
      image: 'https://images.unsplash.com/photo-1560869713-6d1b9f9b1e1a?ixlib=rb-4.0.3',
      price: 'From $80',
      duration: '45-120 minutes',
      benefits: [
        'Professional haircut tailored to your face shape',
        'Long-lasting color that enhances your natural beauty',
        'Healthy, shiny hair with our treatment services',
        'Stylish looks for any occasion',
        'Expert advice on hair care and maintenance'
      ],
      reviews: [
        { name: 'Jessica L.', rating: 5, comment: 'Love my new haircut! The stylist really listened to what I wanted.' },
        { name: 'David K.', rating: 5, comment: 'Best hair coloring I\'ve ever had. The color is so natural and vibrant.' },
        { name: 'Amanda S.', rating: 4, comment: 'Great service, but a bit pricey. Worth it though!' }
      ]
    },
    {
      id: 'spa-massage',
      title: 'Spa & Massage',
      description: 'Relax and unwind with our therapeutic massage services',
      longDescription: 'Our spa and massage services provide the ultimate relaxation experience. Using a combination of techniques and premium oils, our therapists will help you release tension, improve circulation, and promote overall well-being. Each session is customized to your preferences and needs.',
      details: [
        'Swedish Massage',
        'Deep Tissue Massage',
        'Hot Stone Therapy',
        'Aromatherapy',
        'Couples Massage'
      ],
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3',
      price: 'From $150',
      duration: '60-120 minutes',
      benefits: [
        'Reduced stress and anxiety',
        'Improved sleep quality',
        'Relief from muscle tension and pain',
        'Enhanced circulation and lymphatic flow',
        'Overall sense of well-being and relaxation'
      ],
      reviews: [
        { name: 'Robert M.', rating: 5, comment: 'The best massage I\'ve ever had. So relaxing and therapeutic.' },
        { name: 'Jennifer H.', rating: 5, comment: 'Amazing experience! The therapist was very attentive to my needs.' },
        { name: 'Thomas B.', rating: 4, comment: 'Great service, but the room was a bit cold. Otherwise perfect!' }
      ]
    },
    {
      id: 'nail-care',
      title: 'Nail Care',
      description: 'Complete nail care services for hands and feet',
      longDescription: 'Our nail care services provide the perfect pampering experience for your hands and feet. Using premium products and techniques, our nail technicians will help you achieve beautiful, healthy nails. From simple manicures to elaborate nail art, we offer a wide range of services to suit your preferences.',
      details: [
        'Manicure',
        'Pedicure',
        'Gel Nails',
        'Nail Art',
        'Paraffin Treatment'
      ],
      image: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?ixlib=rb-4.0.3',
      price: 'From $50',
      duration: '30-90 minutes',
      benefits: [
        'Healthy, beautiful nails',
        'Relaxing hand and foot massage',
        'Long-lasting polish and treatments',
        'Custom nail art designs',
        'Improved nail health and appearance'
      ],
      reviews: [
        { name: 'Lisa P.', rating: 5, comment: 'Love my gel nails! They last forever and look amazing.' },
        { name: 'Rachel T.', rating: 4, comment: 'Great pedicure service. My feet feel so refreshed!' },
        { name: 'Olivia M.', rating: 5, comment: 'The nail art is incredible! So many compliments on my nails.' }
      ]
    },
    {
      id: 'makeup-services',
      title: 'Makeup Services',
      description: 'Professional makeup application for any occasion',
      longDescription: 'Our makeup services cater to all occasions, from everyday looks to special events. Using high-quality products and techniques, our makeup artists will help you achieve the perfect look that enhances your natural beauty. Whether you\'re preparing for a wedding, party, or just want to learn new techniques, we\'ve got you covered.',
      details: [
        'Bridal Makeup',
        'Special Event Makeup',
        'Natural Makeup',
        'Evening Makeup',
        'Makeup Lessons'
      ],
      image: 'https://images.unsplash.com/photo-1560069014-1e3e1b5e8e96?ixlib=rb-4.0.3',
      price: 'From $90',
      duration: '45-120 minutes',
      benefits: [
        'Flawless, long-lasting makeup',
        'Personalized look for your skin type and features',
        'Professional techniques and product recommendations',
        'Confidence-boosting transformation',
        'Learning new makeup skills and tips'
      ],
      reviews: [
        { name: 'Sophie W.', rating: 5, comment: 'My bridal makeup was perfect! I felt so beautiful on my special day.' },
        { name: 'Emma L.', rating: 5, comment: 'The makeup artist was so talented. I received so many compliments!' },
        { name: 'Isabella R.', rating: 4, comment: 'Great service, but a bit expensive for everyday makeup.' }
      ]
    },
    {
      id: 'waxing',
      title: 'Waxing',
      description: 'Professional hair removal services',
      longDescription: 'Our waxing services provide effective, long-lasting hair removal for various areas of the body. Using high-quality wax and techniques, our estheticians will ensure a comfortable experience with minimal discomfort. Regular waxing can lead to finer, sparser hair growth over time.',
      details: [
        'Full Body Waxing',
        'Facial Waxing',
        'Brazilian Wax',
        'Leg Waxing',
        'Arm Waxing'
      ],
      image: 'https://images.unsplash.com/photo-1560069014-1e3e1b5e8e96?ixlib=rb-4.0.3',
      price: 'From $40',
      duration: '15-90 minutes',
      benefits: [
        'Long-lasting hair removal',
        'Smoother skin for weeks',
        'Reduced hair growth over time',
        'Precise and efficient service',
        'Minimal discomfort with our techniques'
      ],
      reviews: [
        { name: 'Hannah B.', rating: 5, comment: 'Best waxing service I\'ve ever had. So quick and relatively painless!' },
        { name: 'Victoria M.', rating: 4, comment: 'Good service, but a bit pricey compared to other places.' },
        { name: 'Grace K.', rating: 5, comment: 'The esthetician was very professional and made me feel comfortable.' }
      ]
    },
  ];

  useEffect(() => {
    // Find the service with the matching ID
    const foundService = servicesData.find(s => s.id === serviceId);
    if (foundService) {
      setService(foundService);
    } else {
      // If service not found, redirect to services page
      navigate('/services');
    }
  }, [serviceId, navigate]);

  const handleBookingOpen = () => {
    setOpenBooking(true);
  };

  const handleBookingClose = () => {
    setOpenBooking(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookingForm({
      ...bookingForm,
      [name]: value,
    });
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would send the booking data to a server
    console.log('Booking submitted:', bookingForm);
    alert('Booking submitted successfully! We will contact you shortly to confirm your appointment.');
    handleBookingClose();
  };

  if (!service) {
    return (
      <Box sx={{ pt: 12, pb: 8, textAlign: 'center' }}>
        <Typography variant="h4">Loading...</Typography>
      </Box>
    );
  }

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
            {service.title}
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
            {service.description}
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg">
        <Grid container spacing={6}>
          {/* Service Image */}
          <Grid item xs={12} md={6}>
            <Fade in timeout={1000}>
              <Paper
                elevation={3}
                sx={{
                  borderRadius: '15px',
                  overflow: 'hidden',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                }}
              >
                <Box
                  component="img"
                  src={service.image}
                  alt={service.title}
                  sx={{
                    width: '100%',
                    height: 'auto',
                    display: 'block',
                  }}
                />
              </Paper>
            </Fade>
          </Grid>

          {/* Service Details */}
          <Grid item xs={12} md={6}>
            <Fade in timeout={1000} style={{ transitionDelay: '200ms' }}>
              <Paper
                elevation={3}
                sx={{
                  p: 4,
                  borderRadius: '15px',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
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
                  Service Details
                </Typography>
                <Typography variant="body1" paragraph>
                  {service.longDescription}
                </Typography>
                <Divider sx={{ my: 3 }} />
                <List>
                  {service.details.map((detail, index) => (
                    <ListItem key={index}>
                      <ListItemIcon>
                        <CheckCircleOutlineIcon color="primary" />
                      </ListItemIcon>
                      <ListItemText primary={detail} />
                    </ListItem>
                  ))}
                </List>
                <Box sx={{ mt: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box>
                    <Typography variant="h6" color="primary.main" sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <AttachMoneyIcon sx={{ mr: 1 }} /> {service.price}
                    </Typography>
                    <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center' }}>
                      <AccessTimeIcon sx={{ mr: 1, fontSize: '1rem' }} /> {service.duration}
                    </Typography>
                  </Box>
                  <Button
                    variant="contained"
                    size="large"
                    onClick={handleBookingOpen}
                    sx={{
                      bgcolor: 'primary.main',
                      color: 'white',
                      '&:hover': {
                        bgcolor: 'primary.dark',
                      },
                    }}
                  >
                    Book Now
                  </Button>
                </Box>
              </Paper>
            </Fade>
          </Grid>

          {/* Benefits Section */}
          <Grid item xs={12}>
            <Fade in timeout={1000} style={{ transitionDelay: '400ms' }}>
              <Paper
                elevation={3}
                sx={{
                  p: 4,
                  borderRadius: '15px',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                  mt: 4,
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
                  Benefits
                </Typography>
                <Grid container spacing={2}>
                  {service.benefits.map((benefit, index) => (
                    <Grid item xs={12} sm={6} key={index}>
                      <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
                        <CheckCircleOutlineIcon color="primary" sx={{ mr: 2, mt: 0.5 }} />
                        <Typography variant="body1">{benefit}</Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Paper>
            </Fade>
          </Grid>

          {/* Reviews Section */}
          <Grid item xs={12}>
            <Fade in timeout={1000} style={{ transitionDelay: '600ms' }}>
              <Paper
                elevation={3}
                sx={{
                  p: 4,
                  borderRadius: '15px',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                  mt: 4,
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
                  Customer Reviews
                </Typography>
                <Grid container spacing={3}>
                  {service.reviews.map((review, index) => (
                    <Grid item xs={12} sm={6} md={4} key={index}>
                      <Paper
                        elevation={2}
                        sx={{
                          p: 3,
                          borderRadius: '10px',
                          height: '100%',
                        }}
                      >
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                          <PersonIcon color="primary" sx={{ mr: 1 }} />
                          <Typography variant="subtitle1" fontWeight="bold">
                            {review.name}
                          </Typography>
                        </Box>
                        <Rating value={review.rating} readOnly sx={{ mb: 1 }} />
                        <Typography variant="body2">{review.comment}</Typography>
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              </Paper>
            </Fade>
          </Grid>
        </Grid>
      </Container>

      {/* Booking Dialog */}
      <Dialog open={openBooking} onClose={handleBookingClose} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ bgcolor: 'secondary.main', color: 'white' }}>
          Book {service.title}
        </DialogTitle>
        <DialogContent sx={{ mt: 2 }}>
          <form onSubmit={handleBookingSubmit}>
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={12}>
                <TextField
                  required
                  fullWidth
                  label="Name"
                  name="name"
                  value={bookingForm.name}
                  onChange={handleInputChange}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  required
                  fullWidth
                  label="Email"
                  name="email"
                  type="email"
                  value={bookingForm.email}
                  onChange={handleInputChange}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  required
                  fullWidth
                  label="Phone"
                  name="phone"
                  value={bookingForm.phone}
                  onChange={handleInputChange}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  required
                  fullWidth
                  label="Date"
                  name="date"
                  type="date"
                  value={bookingForm.date}
                  onChange={handleInputChange}
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  required
                  fullWidth
                  label="Time"
                  name="time"
                  type="time"
                  value={bookingForm.time}
                  onChange={handleInputChange}
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Additional Notes"
                  name="notes"
                  multiline
                  rows={4}
                  value={bookingForm.notes}
                  onChange={handleInputChange}
                />
              </Grid>
            </Grid>
          </form>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={handleBookingClose}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleBookingSubmit}
            sx={{
              bgcolor: 'primary.main',
              color: 'white',
              '&:hover': {
                bgcolor: 'primary.dark',
              },
            }}
          >
            Book Appointment
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ServiceDetail; 