# 🤖 AI Model Deployment Guide

Deploy the StyleMate AI model to Hugging Face Spaces.

## 📋 Prerequisites

- Hugging Face account
- Git installed
- Python 3.8+ installed

## 🚀 Step-by-Step Deployment

### 1. **Create Hugging Face Space**

1. Go to [Hugging Face Spaces](https://huggingface.co/new-space)
2. Space name: `stylemate-ai`
3. License: MIT
4. SDK: Gradio
5. Hardware: CPU (free tier)
6. Click "Create Space"

### 2. **Clone the Space**

```bash
# Install HF CLI
pip install -U "huggingface_hub[cli]"

# Login to Hugging Face
hf login

# Clone your space
git clone https://huggingface.co/spaces/utkarshexample/stylemate-ai
cd stylemate-ai
```

### 3. **Copy AI Model Files**

```bash
# Copy files from ai-model/ directory
cp ../ai-model/app.py .
cp ../ai-model/requirements.txt .
cp ../ai-model/README.md .
```

### 4. **Deploy to Hugging Face**

```bash
git add .
git commit -m "Add StyleMate AI model"
git push
```

## 🔧 Configuration

### **Update Space Settings**

Edit `README.md` in the Space:

```yaml
---
title: StyleMate AI Fashion Model
emoji: 🤖
colorFrom: purple
colorTo: pink
sdk: gradio
sdk_version: 4.0.0
app_file: app.py
pinned: false
license: mit
short_description: AI-powered fashion recommendation model
---
```

### **Hardware Requirements**

For better performance, consider upgrading to:
- **CPU Basic**: $0.60/hour
- **CPU+**: $1.05/hour
- **T4 Small**: $0.60/hour

## 🧪 Testing

### **Local Testing**

```bash
# Install dependencies
pip install -r requirements.txt

# Run locally
python app.py
```

### **Space Testing**

1. Visit your Space URL
2. Upload a test image
3. Select an occasion
4. Test the API endpoint

## 🔗 API Integration

### **API Endpoint**

Your Space provides this endpoint:

```
POST https://utkarshexample-stylemate-ai.hf.space/api/predict
```

### **Request Format**

```javascript
const formData = new FormData();
formData.append('image', imageFile);
formData.append('occasion', 'wedding');

const response = await fetch('https://utkarshexample-stylemate-ai.hf.space/api/predict', {
  method: 'POST',
  body: formData
});
```

### **Response Format**

```json
{
  "success": true,
  "occasion": "wedding",
  "recommendations": [...],
  "analysis": {...},
  "ai_confidence": 0.85,
  "processing_time": "1.2s"
}
```

## 🔄 Updates

### **Update AI Model**

```bash
# Make changes to app.py
git add .
git commit -m "Update AI model"
git push
```

### **Monitor Performance**

- Check Space logs
- Monitor API response times
- Track error rates

## 🛠️ Troubleshooting

### **Common Issues**

1. **Space Not Starting**: Check requirements.txt
2. **API Errors**: Check Space logs
3. **Slow Responses**: Consider hardware upgrade
4. **Memory Issues**: Optimize model loading

### **Debug Steps**

1. Check Space logs in HF interface
2. Test API endpoint directly
3. Verify all dependencies installed
4. Check for Python errors

## 📊 Performance Monitoring

### **Key Metrics**

- **Response Time**: < 2 seconds
- **Success Rate**: > 95%
- **Memory Usage**: Monitor for leaks
- **CPU Usage**: Optimize for efficiency

### **Optimization Tips**

- Use model caching
- Optimize image preprocessing
- Implement request queuing
- Add error handling

## 🔒 Security

### **API Security**

- Validate all inputs
- Implement rate limiting
- Use HTTPS only
- Sanitize responses

### **Model Security**

- Secure model files
- Validate image formats
- Implement size limits
- Add authentication if needed

## 🎯 Production Checklist

- [ ] Space is running
- [ ] API endpoint working
- [ ] All dependencies installed
- [ ] Performance optimized
- [ ] Error handling implemented
- [ ] Logging configured
- [ ] Security measures in place

## 📞 Support

For AI model issues:
- Check Hugging Face Space logs
- Review Python error messages
- Test API endpoint directly
- Check Space hardware status

---

**Your AI model is ready for production! 🤖**
