# 🚀 Frontend Deployment Guide

Deploy the StyleMate React frontend to GitHub Pages.

## 📋 Prerequisites

- GitHub account
- Git installed
- Node.js 14+ installed

## 🚀 Step-by-Step Deployment

### 1. **Create GitHub Repository**

1. Go to [GitHub](https://github.com/new)
2. Repository name: `stylemate-frontend`
3. Description: `StyleMate AI Fashion App - Frontend`
4. Make it public
5. Click "Create repository"

### 2. **Initialize Frontend Repository**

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

### **Update AI Model URL**

Edit `src/services/api.js`:

```javascript
const AI_MODEL_URL = 'https://utkarshexample-stylemate-ai.hf.space';
```

### **Environment Variables**

Create `.env` file:

```bash
REACT_APP_AI_MODEL_URL=https://utkarshexample-stylemate-ai.hf.space
REACT_APP_ANALYTICS_ID=your-analytics-id
```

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

## 🔄 Updates

### **Deploy Updates**

```bash
# Make changes to code
git add .
git commit -m "Update feature"
git push
npm run deploy
```

## 🛠️ Troubleshooting

### **Common Issues**

1. **Build Fails**: Check for TypeScript/ESLint errors
2. **Deploy Fails**: Check GitHub Pages settings
3. **API Not Working**: Verify AI model URL and CORS settings

### **Debug Steps**

1. Test locally: `npm start`
2. Check build: `npm run build`
3. Check console for API errors
4. Verify AI model is running

## 📊 Analytics

The app tracks these events:
- `photo_uploaded`
- `occasion_selected`
- `recommendations_requested`
- `recommendations_received`
- `outfit_feedback`

## 🎯 Production Checklist

- [ ] Build passes without errors
- [ ] All features tested
- [ ] API integration working
- [ ] Mobile responsive
- [ ] Performance optimized
- [ ] Analytics configured

---

**Your frontend is ready for production! 🎉**
