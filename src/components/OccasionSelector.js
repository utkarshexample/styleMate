import React from 'react';
import { Box, Typography, Grid, Card, CardContent, Button } from '@mui/material';
import { styled } from '@mui/material/styles';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const OccasionCard = styled(Card)(({ theme, selected }) => ({
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  border: selected ? `2px solid ${theme.palette.primary.main}` : '2px solid transparent',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: theme.shadows[8],
    borderColor: theme.palette.primary.main,
  },
}));

const OccasionIcon = styled(Box)(({ theme }) => ({
  fontSize: '3rem',
  marginBottom: theme.spacing(1),
}));

const OccasionSelector = ({ occasions, onOccasionSelect, onTryAgain }) => {
  const handleOccasionClick = (occasion) => {
    onOccasionSelect(occasion);
  };

  return (
    <Box>
      <Box display="flex" alignItems="center" mb={3}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={onTryAgain}
          variant="outlined"
          sx={{ mr: 2 }}
        >
          Back
        </Button>
        <Typography variant="h4" component="h2">
          Select an Occasion
        </Typography>
      </Box>
      
      <Typography variant="body1" color="text.secondary" paragraph>
        Choose the occasion you're dressing for to get personalized recommendations
      </Typography>

      <Grid container spacing={3}>
        {occasions.map((occasion) => (
          <Grid item xs={12} sm={6} md={4} key={occasion.id}>
            <OccasionCard 
              onClick={() => handleOccasionClick(occasion)}
              elevation={2}
            >
              <CardContent sx={{ textAlign: 'center', py: 3 }}>
                <OccasionIcon>
                  {occasion.icon}
                </OccasionIcon>
                <Typography variant="h6" component="h3">
                  {occasion.label}
                </Typography>
              </CardContent>
            </OccasionCard>
          </Grid>
        ))}
      </Grid>

      <Box mt={4} textAlign="center">
        <Typography variant="body2" color="text.secondary">
          🎯 We'll use this to suggest the perfect outfit for your occasion
        </Typography>
      </Box>
    </Box>
  );
};

export default OccasionSelector;
