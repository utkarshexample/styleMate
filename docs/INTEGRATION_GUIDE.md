# 🔗 Integration Guide

Connect the StyleMate frontend with the AI model.

## 🏗️ Architecture Overview

```
┌─────────────────┐    HTTP API    ┌─────────────────┐
│   React App     │ ──────────────► │   AI Model      │
│  (GitHub Pages) │                │ (HF Space)      │
│                 │                │                 │
│ - Photo Upload  │                │ - Image Analysis│
│ - UI Components│                │ - AI Processing │
│ - User Interface│                │ - Recommendations│
└─────────────────┘                └─────────────────┘
```

## 🔧 Configuration

### **Frontend Configuration**

Update `frontend/src/services/api.js`:

```javascript
// AI Model URL - Update with your actual HF Space URL
const AI_MODEL_URL = 'https://utkarshexample-stylemate-ai.hf.space';

export const apiService = {
  async getRecommendations(occasion, imageData) {
    const formData = new FormData();
    formData.append('image', imageData);
    formData.append('occasion', occasion);
    
    const response = await fetch(`${AI_MODEL_URL}/api/predict`, {
      method: 'POST',
      body: formData,
    });
    
    return await response.json();
  }
};
```

### **AI Model Configuration**

Ensure your HF Space has the correct API endpoint in `app.py`:

```python
# The Gradio app automatically creates the API endpoint
# at /api/predict when launched
```

## 🧪 Testing Integration

### **1. Test AI Model Directly**

```bash
curl -X POST https://utkarshexample-stylemate-ai.hf.space/api/predict \
  -F "occasion=wedding" \
  -F "image=@test-image.jpg"
```

### **2. Test Frontend Locally**

```bash
cd frontend/
npm start
# Upload image and test recommendations
```

### **3. Check Browser Console**

Look for these logs:
- `🤖 Calling AI model at: https://...`
- `✅ AI model response: {...}`
- `❌ Error calling AI model: ...`

## 🔄 Data Flow

### **Complete User Journey**

1. **User uploads photo** → Frontend
2. **User selects occasion** → Frontend
3. **Frontend calls AI model** → HTTP API
4. **AI analyzes image** → Computer Vision
5. **AI generates recommendations** → ML Model
6. **AI returns results** → JSON Response
7. **Frontend displays recommendations** → UI

### **API Request/Response**

**Request**:
```javascript
const formData = new FormData();
formData.append('image', imageFile);
formData.append('occasion', 'wedding');

fetch('https://utkarshexample-stylemate-ai.hf.space/api/predict', {
  method: 'POST',
  body: formData
});
```

**Response**:
```json
{
  "success": true,
  "occasion": "wedding",
  "recommendations": [
    {
      "id": 1,
      "title": "Elegant Evening Gown",
      "description": "Perfect for wedding ceremonies",
      "image": "https://...",
      "price": "$189",
      "brand": "Zara",
      "colors": ["black", "navy"],
      "style_tags": ["elegant", "formal"]
    }
  ],
  "analysis": {
    "dominant_colors": ["black", "white"],
    "style_category": "formal",
    "confidence": 0.85
  },
  "ai_confidence": 0.85,
  "processing_time": "1.2s"
}
```

## 🛠️ Troubleshooting

### **Common Issues**

1. **CORS Errors**
   - HF Spaces handle CORS automatically
   - Check if Space is running

2. **API Not Responding**
   - Verify Space URL is correct
   - Check Space logs in HF interface
   - Test API endpoint directly

3. **Image Upload Issues**
   - Check image format (JPEG, PNG, GIF, WebP)
   - Verify image size (< 10MB)
   - Check browser console for errors

### **Debug Steps**

1. **Check AI Model Status**:
   ```bash
   curl https://utkarshexample-stylemate-ai.hf.space
   ```

2. **Test API Endpoint**:
   ```bash
   curl -X POST https://utkarshexample-stylemate-ai.hf.space/api/predict \
     -F "occasion=wedding"
   ```

3. **Check Frontend Console**:
   - Open browser DevTools
   - Look for API call logs
   - Check for error messages

## 📊 Monitoring

### **Frontend Metrics**

- API call success rate
- Response time
- User interactions
- Error rates

### **AI Model Metrics**

- Processing time
- Memory usage
- CPU usage
- Error rates

### **Integration Metrics**

- End-to-end response time
- Success rate
- User satisfaction

## 🔒 Security

### **API Security**

- Validate all inputs
- Sanitize responses
- Use HTTPS only
- Implement rate limiting

### **Data Privacy**

- No image storage
- Process images in real-time
- No personal data retention
- GDPR compliant

## 🚀 Production Deployment

### **Frontend Deployment**

1. Deploy to GitHub Pages
2. Update AI model URL
3. Test all features
4. Monitor performance

### **AI Model Deployment**

1. Deploy to HF Space
2. Test API endpoint
3. Monitor logs
4. Optimize performance

### **Integration Testing**

1. Test complete user flow
2. Verify API connectivity
3. Check error handling
4. Monitor performance

## 📈 Performance Optimization

### **Frontend Optimization**

- Minimize bundle size
- Optimize images
- Implement caching
- Use CDN

### **AI Model Optimization**

- Optimize model loading
- Implement caching
- Use efficient preprocessing
- Monitor resource usage

## 🎯 Production Checklist

- [ ] Frontend deployed to GitHub Pages
- [ ] AI model deployed to HF Space
- [ ] API integration working
- [ ] All features tested
- [ ] Performance optimized
- [ ] Security measures in place
- [ ] Monitoring configured
- [ ] Error handling implemented

## 📞 Support

For integration issues:
- Check API connectivity
- Review error logs
- Test endpoints directly
- Verify configuration

---

**Your StyleMate platform is fully integrated! 🎉**
