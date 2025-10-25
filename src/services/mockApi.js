// Mock API service for AI recommendations
// In a real implementation, this would connect to your AI recommendation API

const MOCK_RECOMMENDATIONS = {
  wedding: [
    {
      id: 1,
      title: 'Elegant Evening Gown',
      description: 'A sophisticated floor-length gown perfect for wedding ceremonies',
      image: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=600&fit=crop',
      price: '$189',
      brand: 'Zara',
      category: 'formal',
    },
    {
      id: 2,
      title: 'Chic Cocktail Dress',
      description: 'A stylish midi dress ideal for wedding receptions',
      image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=600&fit=crop',
      price: '$95',
      brand: 'H&M',
      category: 'semi-formal',
    },
    {
      id: 3,
      title: 'Classic Suit',
      description: 'A timeless suit for formal wedding events',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop',
      price: '$250',
      brand: 'Banana Republic',
      category: 'formal',
    },
  ],
  casual: [
    {
      id: 4,
      title: 'Relaxed Denim Look',
      description: 'Comfortable and stylish for casual outings',
      image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=600&fit=crop',
      price: '$45',
      brand: 'Levi\'s',
      category: 'casual',
    },
    {
      id: 5,
      title: 'Trendy Street Style',
      description: 'Modern and comfortable for everyday wear',
      image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&h=600&fit=crop',
      price: '$65',
      brand: 'Uniqlo',
      category: 'casual',
    },
    {
      id: 6,
      title: 'Cozy Sweater Outfit',
      description: 'Perfect for relaxed weekend activities',
      image: 'https://images.unsplash.com/photo-1571945153237-09d5b0b0b5b5?w=400&h=600&fit=crop',
      price: '$35',
      brand: 'Gap',
      category: 'casual',
    },
  ],
  business: [
    {
      id: 7,
      title: 'Professional Blazer',
      description: 'Sharp and confident look for important meetings',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop',
      price: '$120',
      brand: 'Banana Republic',
      category: 'business',
    },
    {
      id: 8,
      title: 'Executive Dress',
      description: 'Powerful and elegant for boardroom presentations',
      image: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=600&fit=crop',
      price: '$150',
      brand: 'Ann Taylor',
      category: 'business',
    },
    {
      id: 9,
      title: 'Business Casual',
      description: 'Professional yet approachable for client meetings',
      image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=600&fit=crop',
      price: '$85',
      brand: 'J.Crew',
      category: 'business-casual',
    },
  ],
  date: [
    {
      id: 10,
      title: 'Romantic Evening Dress',
      description: 'Elegant and alluring for special date nights',
      image: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=600&fit=crop',
      price: '$125',
      brand: 'Reformation',
      category: 'evening',
    },
    {
      id: 11,
      title: 'Chic Dinner Outfit',
      description: 'Sophisticated and stylish for restaurant dates',
      image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=600&fit=crop',
      price: '$75',
      brand: 'Madewell',
      category: 'smart-casual',
    },
    {
      id: 12,
      title: 'Casual Date Look',
      description: 'Relaxed and charming for coffee dates',
      image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&h=600&fit=crop',
      price: '$55',
      brand: 'Everlane',
      category: 'casual',
    },
  ],
  party: [
    {
      id: 13,
      title: 'Festive Party Dress',
      description: 'Bold and fun for dancing the night away',
      image: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=600&fit=crop',
      price: '$95',
      brand: 'ASOS',
      category: 'party',
    },
    {
      id: 14,
      title: 'Glamorous Evening Look',
      description: 'Show-stopping outfit for special celebrations',
      image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=600&fit=crop',
      price: '$180',
      brand: 'Rent the Runway',
      category: 'formal',
    },
    {
      id: 15,
      title: 'Trendy Party Outfit',
      description: 'Modern and eye-catching for social events',
      image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&h=600&fit=crop',
      price: '$70',
      brand: 'Urban Outfitters',
      category: 'party',
    },
  ],
  gym: [
    {
      id: 16,
      title: 'Performance Activewear',
      description: 'High-quality gear for intense workouts',
      image: 'https://images.unsplash.com/photo-1571945153237-09d5b0b0b5b5?w=400&h=600&fit=crop',
      price: '$45',
      brand: 'Lululemon',
      category: 'athletic',
    },
    {
      id: 17,
      title: 'Comfortable Gym Set',
      description: 'Breathable and flexible for all types of exercise',
      image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=600&fit=crop',
      price: '$35',
      brand: 'Nike',
      category: 'athletic',
    },
    {
      id: 18,
      title: 'Stylish Workout Outfit',
      description: 'Fashionable and functional for gym sessions',
      image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&h=600&fit=crop',
      price: '$55',
      brand: 'Athleta',
      category: 'athletic',
    },
  ],
};

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Mock API service
export const mockApiService = {
  // Get outfit recommendations based on occasion
  async getRecommendations(occasion, imageData = null) {
    // Simulate API processing time
    await delay(1500 + Math.random() * 1000);
    
    const recommendations = MOCK_RECOMMENDATIONS[occasion] || MOCK_RECOMMENDATIONS.casual;
    
    // Add some randomization to make it feel more dynamic
    const shuffled = [...recommendations].sort(() => Math.random() - 0.5);
    
    return {
      success: true,
      data: shuffled.slice(0, 3), // Return 3 recommendations
      occasion,
      processingTime: Math.random() * 2000 + 1000,
    };
  },

  // Submit feedback for an outfit
  async submitFeedback(outfitId, feedback, occasion) {
    await delay(500);
    
    return {
      success: true,
      message: 'Thank you for your feedback!',
      outfitId,
      feedback,
    };
  },

  // Get more recommendations (different from initial set)
  async getMoreRecommendations(occasion, previousIds = []) {
    await delay(1000);
    
    const allRecommendations = MOCK_RECOMMENDATIONS[occasion] || MOCK_RECOMMENDATIONS.casual;
    const filtered = allRecommendations.filter(item => !previousIds.includes(item.id));
    
    return {
      success: true,
      data: filtered.slice(0, 3),
      occasion,
    };
  },

  // Analyze uploaded image (mock)
  async analyzeImage(imageFile) {
    await delay(2000);
    
    return {
      success: true,
      analysis: {
        colors: ['black', 'white', 'blue'],
        style: 'casual',
        season: 'all-season',
        confidence: 0.85,
      },
    };
  },
};

export default mockApiService;
