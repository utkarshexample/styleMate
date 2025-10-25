#!/bin/bash

# StyleMate AI Model Deployment Script
# Deploys AI model to Hugging Face Space

echo "🤖 Deploying StyleMate AI Model to Hugging Face Space..."

# Check if we're in the ai-model directory
if [ ! -f "app.py" ]; then
    echo "❌ Error: Please run this script from the ai-model directory"
    exit 1
fi

# Check if hf CLI is installed
if ! command -v hf &> /dev/null; then
    echo "📦 Installing Hugging Face CLI..."
    pip install -U "huggingface_hub[cli]"
fi

# Login to Hugging Face
echo "🔐 Please login to Hugging Face..."
hf login

# Clone the space (if it doesn't exist)
if [ ! -d "stylemate-ai" ]; then
    echo "📁 Cloning Hugging Face Space..."
    git clone https://huggingface.co/spaces/utkarshexample/stylemate-ai
fi

# Copy files to the space directory
echo "📋 Copying files to HF Space..."
cp app.py stylemate-ai/
cp requirements.txt stylemate-ai/
cp README.md stylemate-ai/

# Navigate to the space directory
cd stylemate-ai

# Add and commit changes
echo "💾 Committing changes to HF Space..."
git add .
git commit -m "Update StyleMate AI model

- Enhanced AI model with real image analysis
- Computer vision and machine learning
- Improved recommendation algorithm
- Better error handling and performance"

# Push to Hugging Face Space
echo "🚀 Deploying to Hugging Face Space..."
git push

if [ $? -eq 0 ]; then
    echo "✅ Deployment successful!"
    echo "🤖 Your AI model is available at: https://huggingface.co/spaces/utkarshexample/stylemate-ai"
    echo "🔗 API endpoint: https://utkarshexample-stylemate-ai.hf.space/api/predict"
else
    echo "❌ Deployment failed. Please check the errors above."
    exit 1
fi
