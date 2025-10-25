#!/bin/bash

# Setup script for Hugging Face Space deployment
# Run this script to set up your Hugging Face Space

echo "🚀 Setting up StyleMate Hugging Face Space..."

# Check if hf CLI is installed
if ! command -v hf &> /dev/null; then
    echo "❌ Hugging Face CLI not found. Installing..."
    pip install -U "huggingface_hub[cli]"
fi

# Login to Hugging Face (you'll need to provide your token)
echo "🔐 Please login to Hugging Face:"
hf login

# Clone the space (if it doesn't exist)
if [ ! -d "stylemate-hf-space" ]; then
    echo "📁 Cloning Hugging Face Space..."
    git clone https://huggingface.co/spaces/utkarshexample/styleMate stylemate-hf-space
fi

# Copy files to the space directory
echo "📋 Copying files to HF Space..."
cp app.py stylemate-hf-space/
cp requirements.txt stylemate-hf-space/
cp README.md stylemate-hf-space/

# Navigate to the space directory
cd stylemate-hf-space

# Add and commit changes
echo "💾 Committing changes to HF Space..."
git add .
git commit -m "Add StyleMate AI Fashion Recommendation App

- Complete Gradio interface for fashion recommendations
- Image analysis and occasion-based suggestions
- API endpoint for React app integration
- Mock data with realistic outfit recommendations
- Responsive design with modern UI"

# Push to Hugging Face Space
echo "🚀 Deploying to Hugging Face Space..."
git push

echo "✅ Setup complete! Your Space should be available at:"
echo "https://huggingface.co/spaces/utkarshexample/styleMate"
echo ""
echo "🔗 Update the HF_SPACE_URL in your React app's mockApi.js file with the actual URL"
