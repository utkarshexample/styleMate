# 🤖 Hugging Face Space Integration Guide

This guide will help you integrate your StyleMate React app with a Hugging Face Space for AI-powered fashion recommendations.

## 📋 Prerequisites

1. **Hugging Face Account**: Sign up at [huggingface.co](https://huggingface.co)
2. **Hugging Face CLI**: Install with `pip install -U "huggingface_hub[cli]"`
3. **Git**: For version control
4. **Python 3.8+**: For the Gradio app

## 🚀 Step 1: Deploy Hugging Face Space

### Option A: Using the Setup Script (Recommended)

```bash
cd /Users/utkarshaman/Documents/Project/styleMate/hf-space
./setup-hf-space.sh
```

### Option B: Manual Setup

1. **Login to Hugging Face**:
   ```bash
   hf login
   ```

2. **Clone your Space**:
   ```bash
   git clone https://huggingface.co/spaces/utkarshexample/styleMate
   cd styleMate
   ```

3. **Copy the files**:
   ```bash
   cp ../hf-space/app.py .
   cp ../hf-space/requirements.txt .
   cp ../hf-space/README.md .
   ```

4. **Commit and push**:
   ```bash
   git add .
   git commit -m "Add StyleMate AI Fashion Recommendation App"
   git push
   ```

## 🔧 Step 2: Update React App

1. **Update the API URL** in `src/services/mockApi.js`:
   ```javascript
   const HF_SPACE_URL = 'https://utkarshexample-stylemate.hf.space';
   ```

2. **The React app is already configured** to use the new API service with fallback to mock data.

## 🧪 Step 3: Test the Integration

1. **Test the HF Space directly**:
   - Visit: `https://huggingface.co/spaces/utkarshexample/styleMate`
   - Upload an image and select an occasion
   - Verify recommendations are returned

2. **Test the React app**:
   - Run: `npm start`
   - Upload a photo and select an occasion
   - Check browser console for API calls

## 🔍 Step 4: Verify Integration

### Check API Endpoint

Test the API endpoint directly:

```bash
curl -X POST https://utkarshexample-stylemate.hf.space/api/predict \
  -F "occasion=wedding" \
  -F "image=@your-image.jpg"
```

### Check React App Console

Look for these logs in the browser console:
- `HF Space not available, using mock data` (if HF Space is down)
- `Error calling HF Space API:` (if there's an error)
- API calls to the HF Space URL

## 🛠️ Troubleshooting

### Common Issues

1. **CORS Errors**:
   - HF Spaces handle CORS automatically
   - If you see CORS errors, check the Space URL

2. **API Not Responding**:
   - Check if the Space is running
   - Verify the URL in `mockApi.js`
   - Check HF Space logs

3. **Image Upload Issues**:
   - Ensure images are under 10MB
   - Supported formats: JPEG, PNG, GIF, WebP

### Debug Steps

1. **Check HF Space Status**:
   ```bash
   hf space info utkarshexample/styleMate
   ```

2. **View Space Logs**:
   - Go to your Space on Hugging Face
   - Check the "Logs" tab

3. **Test API Directly**:
   ```bash
   curl -X POST https://utkarshexample-stylemate.hf.space/api/predict \
     -H "Content-Type: application/json" \
     -d '{"occasion": "wedding"}'
   ```

## 📊 Monitoring

### Analytics Integration

The React app tracks:
- `recommendations_requested`: When API is called
- `recommendations_received`: When API responds
- `recommendations_error`: When API fails
- `source`: Whether data came from HF Space or mock

### Performance Monitoring

- **API Response Time**: Tracked in analytics
- **Success Rate**: Monitor API success/failure rates
- **Fallback Usage**: Track when mock data is used

## 🔄 Updates and Maintenance

### Updating the HF Space

1. **Make changes** to `hf-space/app.py`
2. **Copy to HF Space**:
   ```bash
   cp hf-space/app.py stylemate-hf-space/
   cd stylemate-hf-space
   git add . && git commit -m "Update app" && git push
   ```

### Updating the React App

1. **Make changes** to React components
2. **Test locally**: `npm start`
3. **Deploy**: `npm run deploy`

## 🎯 Production Considerations

### Security

- **API Keys**: Store in environment variables
- **Rate Limiting**: HF Spaces have built-in rate limiting
- **Input Validation**: Both apps validate inputs

### Performance

- **Caching**: Consider caching recommendations
- **Image Optimization**: Compress images before sending
- **CDN**: Use CDN for static assets

### Monitoring

- **Uptime**: Monitor HF Space availability
- **Performance**: Track API response times
- **Errors**: Monitor error rates and types

## 📚 Additional Resources

- [Hugging Face Spaces Documentation](https://huggingface.co/docs/hub/spaces)
- [Gradio Documentation](https://gradio.app/docs/)
- [React Deployment Guide](https://create-react-app.dev/docs/deployment/)

## 🆘 Support

If you encounter issues:

1. **Check the logs** in both HF Space and React app
2. **Verify URLs** are correct
3. **Test API endpoints** directly
4. **Check browser console** for errors

Your StyleMate app should now be fully integrated with the Hugging Face Space for AI-powered fashion recommendations! 🎉
