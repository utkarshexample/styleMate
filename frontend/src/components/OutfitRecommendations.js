import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  Button, 
  Grid, 
  Card, 
  CardMedia, 
  CardContent, 
  CardActions,
  Chip,
  CircularProgress,
  Alert
} from '@mui/material';
import { styled } from '@mui/material/styles';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import RefreshIcon from '@mui/icons-material/Refresh';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import ThumbDownIcon from '@mui/icons-material/ThumbDown';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';

const OutfitCard = styled(Card)(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: theme.shadows[8],
  },
}));

const CardMediaStyled = styled(CardMedia)(({ theme }) => ({
  height: 300,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
}));

const FeedbackButton = styled(Button)(({ theme, feedback }) => ({
  minWidth: 'auto',
  padding: theme.spacing(1),
  ...(feedback === 'like' && {
    color: theme.palette.success.main,
    '&:hover': {
      backgroundColor: theme.palette.success.light + '20',
    },
  }),
  ...(feedback === 'dislike' && {
    color: theme.palette.error.main,
    '&:hover': {
      backgroundColor: theme.palette.error.light + '20',
    },
  }),
}));

const OutfitRecommendations = ({
  uploadedImage,
  selectedOccasion,
  recommendations,
  isLoading,
  onGetRecommendations,
  onOutfitFeedback,
  onTryAgain
}) => {
  const [feedback, setFeedback] = useState({});

  const handleFeedback = (outfitId, feedbackType) => {
    setFeedback(prev => ({
      ...prev,
      [outfitId]: feedbackType
    }));
    onOutfitFeedback(outfitId, feedbackType);
  };

  const handleGetNewRecommendations = () => {
    onGetRecommendations();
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
          Start Over
        </Button>
        <Typography variant="h4" component="h2">
          Your Recommendations
        </Typography>
      </Box>

      <Box mb={3}>
        <Typography variant="body1" color="text.secondary" paragraph>
          Here are some outfit suggestions for your <strong>{selectedOccasion.label}</strong> occasion:
        </Typography>
      </Box>

      {!recommendations.length && !isLoading && (
        <Box textAlign="center" py={4}>
          <Button
            variant="contained"
            size="large"
            startIcon={<RefreshIcon />}
            onClick={handleGetNewRecommendations}
            sx={{ mb: 2 }}
          >
            Get AI Recommendations
          </Button>
          <Typography variant="body2" color="text.secondary">
            Click the button above to get personalized outfit suggestions
          </Typography>
        </Box>
      )}

      {isLoading && (
        <Box textAlign="center" py={4}>
          <CircularProgress size={60} />
          <Typography variant="h6" sx={{ mt: 2 }}>
            AI is analyzing your style...
          </Typography>
          <Typography variant="body2" color="text.secondary">
            This may take a few moments
          </Typography>
        </Box>
      )}

      {recommendations.length > 0 && (
        <>
          <Grid container spacing={3}>
            {recommendations.map((outfit) => (
              <Grid item xs={12} sm={6} md={4} key={outfit.id}>
                <OutfitCard elevation={3}>
                  <CardMediaStyled
                    image={outfit.image}
                    title={outfit.title}
                  />
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                      {outfit.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" paragraph>
                      {outfit.description}
                    </Typography>
                    <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                      <Chip 
                        label={outfit.brand} 
                        size="small" 
                        variant="outlined" 
                        color="primary"
                      />
                      <Typography variant="h6" color="primary">
                        {outfit.price}
                      </Typography>
                    </Box>
                  </CardContent>
                  <CardActions sx={{ justifyContent: 'space-between', p: 2 }}>
                    <Box>
                      <FeedbackButton
                        feedback="like"
                        onClick={() => handleFeedback(outfit.id, 'like')}
                        disabled={feedback[outfit.id] === 'like'}
                        startIcon={<ThumbUpIcon />}
                      >
                        Like
                      </FeedbackButton>
                      <FeedbackButton
                        feedback="dislike"
                        onClick={() => handleFeedback(outfit.id, 'dislike')}
                        disabled={feedback[outfit.id] === 'dislike'}
                        startIcon={<ThumbDownIcon />}
                        sx={{ ml: 1 }}
                      >
                        Dislike
                      </FeedbackButton>
                    </Box>
                    <Button
                      size="small"
                      startIcon={<ShoppingBagIcon />}
                      variant="outlined"
                    >
                      Shop
                    </Button>
                  </CardActions>
                </OutfitCard>
              </Grid>
            ))}
          </Grid>

          <Box mt={4} textAlign="center">
            <Button
              variant="outlined"
              startIcon={<RefreshIcon />}
              onClick={handleGetNewRecommendations}
              sx={{ mr: 2 }}
            >
              Get More Suggestions
            </Button>
            <Button
              variant="outlined"
              onClick={onTryAgain}
            >
              Try Different Photo
            </Button>
          </Box>

          <Box mt={3}>
            <Alert severity="info">
              💡 Your feedback helps us improve recommendations! Like or dislike outfits to get better suggestions.
            </Alert>
          </Box>
        </>
      )}
    </Box>
  );
};

export default OutfitRecommendations;
