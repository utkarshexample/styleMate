# 🚀 Frontend Deployment Guide

This guide will help you deploy the StyleMate React frontend to GitHub Pages.

## 📋 Prerequisites

- GitHub account
- Git installed
- Node.js 14+ installed

## 🏗️ Project Structure

```
frontend/
├── src/                    # React source code
├── public/                # Static assets
├── package.json          # Dependencies
└── README.md             # Documentation
```

## 🚀 Deployment Steps

### 1. **Create GitHub Repository**

```bash
# Create new repository on GitHub
# Repository name: stylemate-frontend
# Description: StyleMate AI Fashion App - Frontend
```

### 2. **Initialize Git Repository**

```bash
cd frontend/
git init
git remote add origin https://github.com/utkarshexample/stylemate-frontend.git
```

### 3. **Configure for GitHub Pages**

Update `package.json`:

```json
{
  "name": "stylemate-frontend",
  "homepage": "https://utkarshexample.github.io/stylemate-frontend",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build"
  }
}
```

### 4. **Install Dependencies**

```bash
npm install
npm install --save-dev gh-pages
```

### 5. **Deploy to GitHub Pages**

```bash
git add .
git commit -m "Initial frontend deployment"
git push -u origin main
npm run deploy
```

## 🔧 Configuration

### **Environment Variables**

Create `.env` file:

```bash
REACT_APP_AI_MODEL_URL=https://utkarshexample-stylemate.hf.space
REACT_APP_ANALYTICS_ID=your-analytics-id
```

### **API Integration**

The frontend automatically calls the AI model at:
- **Development**: `http://localhost:7860/api/predict`
- **Production**: `https://your-hf-space.hf.space/api/predict`

## 🧪 Testing

### **Local Development**

```bash
npm start
# Opens http://localhost:3000
```

### **Production Build**

```bash
npm run build
# Creates optimized build in /build folder
```

## 📊 Analytics Integration

### **Google Analytics**

Add to `public/index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### **Custom Analytics**

The app tracks these events:
- `photo_uploaded`
- `occasion_selected`
- `recommendations_requested`
- `recommendations_received`
- `outfit_feedback`

## 🔄 Updates

### **Deploy Updates**

```bash
# Make changes to code
git add .
git commit -m "Update feature"
git push
npm run deploy
```

### **Version Management**

Use semantic versioning:

```bash
npm version patch  # 1.0.0 -> 1.0.1
npm version minor  # 1.0.0 -> 1.1.0
npm version major  # 1.0.0 -> 2.0.0
```

## 🛠️ Troubleshooting

### **Common Issues**

1. **Build Fails**:
   ```bash
   npm run build
   # Check for TypeScript/ESLint errors
   ```

2. **Deploy Fails**:
   ```bash
   npm run deploy
   # Check GitHub Pages settings
   ```

3. **API Not Working**:
   - Check AI model URL in `src/services/mockApi.js`
   - Verify CORS settings
   - Check browser console for errors

### **Debug Steps**

1. **Check Build**:
   ```bash
   npm run build
   # Verify no errors in build output
   ```

2. **Test Locally**:
   ```bash
   npm start
   # Test all features locally
   ```

3. **Check Console**:
   - Open browser DevTools
   - Look for API call logs
   - Check for CORS errors

## 📈 Performance Optimization

### **Build Optimization**

```bash
# Analyze bundle size
npm run build
npx serve -s build
```

### **Image Optimization**

- Use WebP format for images
- Compress images before upload
- Implement lazy loading

### **Caching Strategy**

- Set appropriate cache headers
- Use CDN for static assets
- Implement service worker for offline support

## 🔒 Security

### **Content Security Policy**

Add to `public/index.html`:

```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self' 'unsafe-inline'; 
               style-src 'self' 'unsafe-inline';">
```

### **API Security**

- Validate all API responses
- Sanitize user inputs
- Use HTTPS for all communications

## 📱 Mobile Optimization

### **Responsive Design**

- Test on various screen sizes
- Optimize touch interactions
- Implement mobile-first design

### **Performance**

- Minimize bundle size
- Optimize images
- Use efficient rendering

## 🎯 Production Checklist

- [ ] Build passes without errors
- [ ] All features tested
- [ ] Analytics configured
- [ ] API integration working
- [ ] Mobile responsive
- [ ] Performance optimized
- [ ] Security headers set
- [ ] Error handling implemented

## 📞 Support

For deployment issues:
- Check GitHub Pages documentation
- Review build logs
- Test locally first
- Check browser console for errors

---

**Your StyleMate frontend is now ready for production! 🎉**
