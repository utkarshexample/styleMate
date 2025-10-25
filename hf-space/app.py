import gradio as gr
import requests
import base64
import json
from PIL import Image
import io
import random

# Mock fashion recommendation data
FASHION_RECOMMENDATIONS = {
    "wedding": [
        {
            "id": 1,
            "title": "Elegant Evening Gown",
            "description": "A sophisticated floor-length gown perfect for wedding ceremonies",
            "image": "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=600&fit=crop",
            "price": "$189",
            "brand": "Zara",
            "category": "formal"
        },
        {
            "id": 2,
            "title": "Chic Cocktail Dress",
            "description": "A stylish midi dress ideal for wedding receptions",
            "image": "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=600&fit=crop",
            "price": "$95",
            "brand": "H&M",
            "category": "semi-formal"
        }
    ],
    "casual": [
        {
            "id": 3,
            "title": "Relaxed Denim Look",
            "description": "Comfortable and stylish for casual outings",
            "image": "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=600&fit=crop",
            "price": "$45",
            "brand": "Levi's",
            "category": "casual"
        },
        {
            "id": 4,
            "title": "Trendy Street Style",
            "description": "Modern and comfortable for everyday wear",
            "image": "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&h=600&fit=crop",
            "price": "$65",
            "brand": "Uniqlo",
            "category": "casual"
        }
    ],
    "business": [
        {
            "id": 5,
            "title": "Professional Blazer",
            "description": "Sharp and confident look for important meetings",
            "image": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop",
            "price": "$120",
            "brand": "Banana Republic",
            "category": "business"
        },
        {
            "id": 6,
            "title": "Executive Dress",
            "description": "Powerful and elegant for boardroom presentations",
            "image": "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=600&fit=crop",
            "price": "$150",
            "brand": "Ann Taylor",
            "category": "business"
        }
    ],
    "date": [
        {
            "id": 7,
            "title": "Romantic Evening Dress",
            "description": "Elegant and alluring for special date nights",
            "image": "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=600&fit=crop",
            "price": "$125",
            "brand": "Reformation",
            "category": "evening"
        },
        {
            "id": 8,
            "title": "Chic Dinner Outfit",
            "description": "Sophisticated and stylish for restaurant dates",
            "image": "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=600&fit=crop",
            "price": "$75",
            "brand": "Madewell",
            "category": "smart-casual"
        }
    ],
    "party": [
        {
            "id": 9,
            "title": "Festive Party Dress",
            "description": "Bold and fun for dancing the night away",
            "image": "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=600&fit=crop",
            "price": "$95",
            "brand": "ASOS",
            "category": "party"
        },
        {
            "id": 10,
            "title": "Glamorous Evening Look",
            "description": "Show-stopping outfit for special celebrations",
            "image": "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=600&fit=crop",
            "price": "$180",
            "brand": "Rent the Runway",
            "category": "formal"
        }
    ],
    "gym": [
        {
            "id": 11,
            "title": "Performance Activewear",
            "description": "High-quality gear for intense workouts",
            "image": "https://images.unsplash.com/photo-1571945153237-09d5b0b0b5b5?w=400&h=600&fit=crop",
            "price": "$45",
            "brand": "Lululemon",
            "category": "athletic"
        },
        {
            "id": 12,
            "title": "Comfortable Gym Set",
            "description": "Breathable and flexible for all types of exercise",
            "image": "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=600&fit=crop",
            "price": "$35",
            "brand": "Nike",
            "category": "athletic"
        }
    ]
}

def analyze_image(image):
    """Analyze uploaded image and return style analysis"""
    if image is None:
        return "No image provided"
    
    # Simulate AI analysis
    analysis = {
        "colors": ["black", "white", "blue"],
        "style": "casual",
        "season": "all-season",
        "confidence": 0.85,
        "body_type": "athletic",
        "preferred_colors": ["navy", "gray", "white"]
    }
    
    return f"Image Analysis:\nColors detected: {', '.join(analysis['colors'])}\nStyle: {analysis['style']}\nSeason: {analysis['season']}\nConfidence: {analysis['confidence']:.2f}"

def get_fashion_recommendations(occasion, image):
    """Get fashion recommendations based on occasion and image"""
    if not occasion:
        return "Please select an occasion"
    
    # Get recommendations for the selected occasion
    recommendations = FASHION_RECOMMENDATIONS.get(occasion, FASHION_RECOMMENDATIONS["casual"])
    
    # Simulate AI processing time
    import time
    time.sleep(1)
    
    # Return formatted recommendations
    result = f"🎯 **Fashion Recommendations for {occasion.title()}**\n\n"
    
    for i, outfit in enumerate(recommendations[:3], 1):
        result += f"**{i}. {outfit['title']}**\n"
        result += f"   💰 Price: {outfit['price']}\n"
        result += f"   🏷️ Brand: {outfit['brand']}\n"
        result += f"   📝 Description: {outfit['description']}\n"
        result += f"   🖼️ Image: {outfit['image']}\n\n"
    
    return result

def get_recommendations_json(occasion, image):
    """Return recommendations as JSON for API consumption"""
    if not occasion:
        return json.dumps({"error": "Please select an occasion"})
    
    recommendations = FASHION_RECOMMENDATIONS.get(occasion, FASHION_RECOMMENDATIONS["casual"])
    
    # Simulate AI processing
    import time
    time.sleep(0.5)
    
    return json.dumps({
        "success": True,
        "occasion": occasion,
        "recommendations": recommendations[:3],
        "analysis": {
            "colors": ["black", "white", "blue"],
            "style": "casual",
            "confidence": 0.85
        }
    })

# Create Gradio interface
with gr.Blocks(title="StyleMate AI Fashion Recommendations", theme=gr.themes.Soft()) as demo:
    gr.Markdown("# 🎨 StyleMate - AI Fashion Recommendations")
    gr.Markdown("Upload your photo and select an occasion to get personalized outfit suggestions!")
    
    with gr.Row():
        with gr.Column():
            image_input = gr.Image(label="Upload Your Photo", type="pil")
            occasion_dropdown = gr.Dropdown(
                choices=["wedding", "casual", "business", "date", "party", "gym"],
                label="Select Occasion",
                value="casual"
            )
            analyze_btn = gr.Button("🔍 Analyze Image", variant="secondary")
            recommend_btn = gr.Button("✨ Get Recommendations", variant="primary")
            
        with gr.Column():
            analysis_output = gr.Textbox(label="Image Analysis", lines=6)
            recommendations_output = gr.Textbox(label="Fashion Recommendations", lines=15)
    
    # API endpoint for JSON responses
    with gr.Row():
        api_btn = gr.Button("🔗 Get API Response (JSON)", variant="outline")
        api_output = gr.Textbox(label="API Response (JSON)", lines=10)
    
    # Event handlers
    analyze_btn.click(
        fn=analyze_image,
        inputs=[image_input],
        outputs=analysis_output
    )
    
    recommend_btn.click(
        fn=get_fashion_recommendations,
        inputs=[occasion_dropdown, image_input],
        outputs=recommendations_output
    )
    
    api_btn.click(
        fn=get_recommendations_json,
        inputs=[occasion_dropdown, image_input],
        outputs=api_output
    )
    
    # Footer
    gr.Markdown("---")
    gr.Markdown("### 🚀 API Endpoint")
    gr.Markdown("This Space also provides a REST API endpoint for integration with your React app:")
    gr.Markdown("`POST /api/predict` - Send image and occasion to get JSON recommendations")

# Launch the app
if __name__ == "__main__":
    demo.launch(
        server_name="0.0.0.0",
        server_port=7860,
        share=False
    )
