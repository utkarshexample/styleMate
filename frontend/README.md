# StyleMate - AI Fashion Recommendations

StyleMate is a React application that provides AI-powered fashion recommendations based on user photos and occasion selection. Users can upload their photos, select an occasion, and receive personalized outfit suggestions.

## Features

- 📸 **Photo Upload**: Drag & drop or click to upload photos
- 🎯 **Occasion Selection**: Choose from various occasions (Wedding, Casual, Business, etc.)
- 🤖 **AI Recommendations**: Get personalized outfit suggestions
- 👍 **Feedback System**: Like/dislike outfits to improve recommendations
- 📊 **Analytics**: Track user interactions and behavior
- 🎨 **Modern UI**: Beautiful, responsive design with Material-UI

## Tech Stack

- **React 18** - Frontend framework
- **Material-UI (MUI)** - UI component library
- **React Dropzone** - File upload functionality
- **Vanilla JavaScript** - Core functionality
- **CSS-in-JS** - Styled components with MUI

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd stylemate
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Building for Production

```bash
npm run build
```

This builds the app for production to the `build` folder.

## Project Structure

```
src/
├── components/
│   ├── PhotoUpload.js          # Photo upload component
│   ├── OccasionSelector.js     # Occasion selection component
│   └── OutfitRecommendations.js # Outfit cards and feedback
├── services/
│   └── mockApi.js              # Mock API service
├── utils/
│   └── analytics.js            # Analytics tracking
├── App.js                      # Main application component
└── index.js                    # Application entry point
```

## Features Overview

### 1. Photo Upload
- Drag and drop interface
- Support for multiple image formats (JPEG, PNG, GIF, WebP)
- File size validation (max 10MB)
- Image preview functionality

### 2. Occasion Selection
- Six predefined occasions:
  - 💒 Wedding
  - 👕 Casual Outing
  - 💼 Business Meeting
  - 🌹 Date Night
  - 🎉 Party
  - 💪 Gym/Workout

### 3. AI Recommendations
- Mock AI service that returns outfit suggestions
- Personalized based on occasion
- Includes outfit details (title, description, price, brand)
- High-quality stock images

### 4. Feedback System
- Like/Dislike buttons for each outfit
- Feedback tracking for analytics
- Option to get more recommendations

### 5. Analytics Integration
- Event tracking for user interactions
- Support for Google Analytics, Hotjar
- Custom analytics endpoint
- Development logging

## Customization

### Adding New Occasions

Edit the `OCCASIONS` array in `src/App.js`:

```javascript
const OCCASIONS = [
  { id: 'new-occasion', label: 'New Occasion', icon: '🎯' },
  // ... existing occasions
];
```

### Adding Analytics Services

Update `src/utils/analytics.js` to integrate with your preferred analytics service:

```javascript
// Example: Google Analytics 4
if (typeof gtag !== 'undefined') {
  gtag('event', event.name, event.properties);
}
```

### Styling Customization

The app uses Material-UI theming. Customize the theme in `src/index.js`:

```javascript
const theme = createTheme({
  palette: {
    primary: { main: '#6366f1' },
    // ... other theme options
  },
});
```

## API Integration

The app currently uses a mock API service. To integrate with a real AI recommendation API:

1. Replace `src/services/mockApi.js` with your actual API service
2. Update the API endpoints and request/response formats
3. Handle authentication if required
4. Add error handling and loading states

## Analytics Events

The app tracks the following events:

- `photo_uploaded` - When a user uploads a photo
- `occasion_selected` - When an occasion is selected
- `recommendations_requested` - When AI recommendations are requested
- `recommendations_received` - When recommendations are received
- `outfit_feedback` - When user likes/dislikes an outfit
- `try_again_clicked` - When user starts over

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Future Enhancements

- [ ] Real AI integration
- [ ] User accounts and preferences
- [ ] Shopping cart functionality
- [ ] Social sharing
- [ ] Mobile app version
- [ ] Advanced filtering options
- [ ] Size recommendations
- [ ] Color palette analysis
