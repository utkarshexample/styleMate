import React, { useState } from 'react';
import { Container, Box, Typography, Paper } from '@mui/material';
import { styled } from '@mui/material/styles';
import PhotoUpload from './components/PhotoUpload';
import OccasionSelector from './components/OccasionSelector';
import OutfitRecommendations from './components/OutfitRecommendations';
import { trackEvent } from './utils/analytics';
import { apiService } from './services/mockApi';

const StyledContainer = styled(Container)(({ theme }) => ({
  minHeight: '100vh',
  paddingTop: theme.spacing(4),
  paddingBottom: theme.spacing(4),
}));

const HeroSection = styled(Box)(({ theme }) => ({
  textAlign: 'center',
  marginBottom: theme.spacing(6),
}));

const MainPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  borderRadius: theme.spacing(2),
  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
}));

const OCCASIONS = [
  { id: 'wedding', label: 'Wedding', icon: '💒' },
  { id: 'casual', label: 'Casual Outing', icon: '👕' },
  { id: 'business', label: 'Business Meeting', icon: '💼' },
  { id: 'date', label: 'Date Night', icon: '🌹' },
  { id: 'party', label: 'Party', icon: '🎉' },
  { id: 'gym', label: 'Gym/Workout', icon: '💪' },
];

const App = () => {
  const [uploadedImage, setUploadedImage] = useState(null);
  const [selectedOccasion, setSelectedOccasion] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleImageUpload = (imageFile) => {
    setUploadedImage(imageFile);
    setRecommendations([]);
    trackEvent('photo_uploaded', { filename: imageFile.name });
  };

  const handleOccasionSelect = (occasion) => {
    setSelectedOccasion(occasion);
    trackEvent('occasion_selected', { occasion: occasion.id });
  };

  const handleGetRecommendations = async () => {
    if (!uploadedImage || !selectedOccasion) return;

    setIsLoading(true);
    trackEvent('recommendations_requested', { 
      occasion: selectedOccasion.id,
      hasImage: !!uploadedImage 
    });

    try {
      // Call the API service (HF Space or mock fallback)
      const result = await apiService.getRecommendations(selectedOccasion.id, uploadedImage);
      
      if (result.success) {
        setRecommendations(result.data);
        trackEvent('recommendations_received', { 
          count: result.data.length,
          source: result.source || 'unknown'
        });
      } else {
        throw new Error('Failed to get recommendations');
      }
    } catch (error) {
      console.error('Error fetching recommendations:', error);
      trackEvent('recommendations_error', { error: error.message });
      
      // Show error message to user
      setRecommendations([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOutfitFeedback = (outfitId, feedback) => {
    trackEvent('outfit_feedback', { 
      outfitId, 
      feedback,
      occasion: selectedOccasion?.id 
    });
  };

  const handleTryAgain = () => {
    setUploadedImage(null);
    setSelectedOccasion(null);
    setRecommendations([]);
    trackEvent('try_again_clicked');
  };

  return (
    <StyledContainer maxWidth="lg">
      <HeroSection>
        <Typography variant="h1" component="h1" gutterBottom color="primary">
          StyleMate
        </Typography>
        <Typography variant="h5" color="text.secondary" paragraph>
          AI-Powered Fashion Recommendations
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
          Upload your photo, select an occasion, and get personalized outfit suggestions powered by AI
        </Typography>
      </HeroSection>

      <MainPaper elevation={3}>
        {!uploadedImage ? (
          <PhotoUpload onImageUpload={handleImageUpload} />
        ) : !selectedOccasion ? (
          <OccasionSelector 
            occasions={OCCASIONS}
            onOccasionSelect={handleOccasionSelect}
            onTryAgain={handleTryAgain}
          />
        ) : (
          <OutfitRecommendations
            uploadedImage={uploadedImage}
            selectedOccasion={selectedOccasion}
            recommendations={recommendations}
            isLoading={isLoading}
            onGetRecommendations={handleGetRecommendations}
            onOutfitFeedback={handleOutfitFeedback}
            onTryAgain={handleTryAgain}
          />
        )}
      </MainPaper>
    </StyledContainer>
  );
};

export default App;
