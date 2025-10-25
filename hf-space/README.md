---
title: StyleMate AI Fashion Recommendations
emoji: 👗
colorFrom: purple
colorTo: pink
sdk: gradio
sdk_version: 4.0.0
app_file: app.py
pinned: false
license: mit
short_description: AI-powered fashion recommendation system for personalized outfit suggestions
---

# 👗 StyleMate AI Fashion Recommendations

An AI-powered fashion recommendation system that provides personalized outfit suggestions based on user photos and occasion selection.

## Features

- 📸 **Image Analysis**: Upload photos to get style analysis
- 🎯 **Occasion-Based Recommendations**: Get suggestions for weddings, casual outings, business meetings, dates, parties, and gym sessions
- 🤖 **AI-Powered**: Intelligent outfit matching based on occasion and style
- 🔗 **API Integration**: RESTful API for easy integration with web applications
- 📱 **Responsive Interface**: Works on desktop and mobile devices

## How to Use

1. **Upload a Photo**: Click on the image upload area to select your photo
2. **Select an Occasion**: Choose from the dropdown menu (Wedding, Casual, Business, Date, Party, Gym)
3. **Get Analysis**: Click "Analyze Image" to see style analysis
4. **Get Recommendations**: Click "Get Recommendations" to receive personalized outfit suggestions
5. **API Integration**: Use the JSON API response for web app integration

## API Endpoint

For integration with your React app, use the following endpoint:

```bash
POST /api/predict
Content-Type: application/json

{
  "occasion": "wedding",
  "image": "base64_encoded_image"
}
```

## Response Format

```json
{
  "success": true,
  "occasion": "wedding",
  "recommendations": [
    {
      "id": 1,
      "title": "Elegant Evening Gown",
      "description": "A sophisticated floor-length gown perfect for wedding ceremonies",
      "image": "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=600&fit=crop",
      "price": "$189",
      "brand": "Zara",
      "category": "formal"
    }
  ],
  "analysis": {
    "colors": ["black", "white", "blue"],
    "style": "casual",
    "confidence": 0.85
  }
}
```

## Integration with React App

This Hugging Face Space serves as the backend API for the StyleMate React application. The React app can call this API to get AI-powered fashion recommendations.

## Technology Stack

- **Gradio**: Web interface framework
- **Python**: Backend logic
- **PIL (Pillow)**: Image processing
- **JSON**: API response format

## License

MIT License - Feel free to use this for your own projects!
