# 🎨 StyleMate - AI Fashion Recommendation Platform

A complete AI-powered fashion recommendation platform with separate frontend and AI model components.

## 🏗️ Project Structure

```
styleMate/
├── frontend/              # React Frontend (GitHub Pages)
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── README.md
├── ai-model/              # AI Model (Hugging Face Space)
│   ├── app.py
│   ├── requirements.txt
│   └── README.md
└── docs/                  # Documentation
    ├── FRONTEND_DEPLOYMENT.md
    ├── AI_MODEL_DEPLOYMENT.md
    └── INTEGRATION_GUIDE.md
```

## 🚀 Quick Start

### **Frontend (React App)**
```bash
cd frontend/
npm install
npm start
```

### **AI Model (Hugging Face Space)**
```bash
cd ai-model/
# Deploy to Hugging Face Space
```

## 🔗 Integration

The frontend calls the AI model via HTTP API:

```javascript
// Frontend calls AI model
const response = await fetch('https://your-hf-space.hf.space/api/predict', {
  method: 'POST',
  body: formData
});
```

## 📚 Documentation

- **Frontend Deployment**: [docs/FRONTEND_DEPLOYMENT.md](docs/FRONTEND_DEPLOYMENT.md)
- **AI Model Deployment**: [docs/AI_MODEL_DEPLOYMENT.md](docs/AI_MODEL_DEPLOYMENT.md)
- **Integration Guide**: [docs/INTEGRATION_GUIDE.md](docs/INTEGRATION_GUIDE.md)

## 🎯 Features

- **🤖 Real AI Analysis**: Computer vision and machine learning
- **📱 Responsive Design**: Works on all devices
- **🔗 API Integration**: Clean separation of concerns
- **📊 Analytics**: User interaction tracking
- **🎨 Modern UI**: Beautiful Material-UI design

## 🛠️ Development

### **Frontend Development**
```bash
cd frontend/
npm start          # Development server
npm run build      # Production build
npm run deploy     # Deploy to GitHub Pages
```

### **AI Model Development**
```bash
cd ai-model/
python app.py      # Local development
# Deploy to Hugging Face Space
```

## 📦 Deployment

### **Frontend → GitHub Pages**
- Repository: `https://github.com/utkarshexample/stylemate-frontend`
- Live URL: `https://utkarshexample.github.io/stylemate-frontend`

### **AI Model → Hugging Face Space**
- Space: `https://huggingface.co/spaces/utkarshexample/stylemate-ai`
- API URL: `https://utkarshexample-stylemate-ai.hf.space`

## 🔧 Configuration

Update the AI model URL in `frontend/src/services/api.js`:

```javascript
const AI_MODEL_URL = 'https://utkarshexample-stylemate-ai.hf.space';
```

## 📞 Support

For issues or questions:
- **Frontend Issues**: GitHub repository issues
- **AI Model Issues**: Hugging Face Space discussions
- **Integration Issues**: Check API connectivity

---

**Built with ❤️ for the future of fashion AI**
