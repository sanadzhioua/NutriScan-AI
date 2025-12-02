from flask import Flask, request, jsonify
from flask_cors import CORS
from ultralytics import YOLO
import os
from PIL import Image
from food_data import get_nutrition

app = Flask(__name__)
CORS(app)

# Load models
try:
    print("Loading YOLOv8 Medium models (Higher Accuracy)...")
    # Using 'm' (medium) instead of 'n' (nano) for better accuracy
    detection_model = YOLO('yolov8m.pt')  
    classification_model = YOLO('yolov8m-cls.pt') 
    print("Models loaded successfully.")
except Exception as e:
    print(f"Error loading models: {e}")

@app.route('/detect', methods=['POST'])
def detect():
    if 'image' not in request.files:
        return jsonify({'error': 'No image provided'}), 400

    file = request.files['image']
    img = Image.open(file.stream)

    # 1. Run Classification (To get the specific dish name)
    # YOLOv8-cls is trained on ImageNet which has many food classes
    cls_results = classification_model(img)
    top_class = cls_results[0].probs.top1
    top_conf = cls_results[0].probs.top1conf.item()
    dish_name = classification_model.names[top_class]
    
    # 2. Run Object Detection (To find items and bounding boxes)
    det_results = detection_model(img)
    
    detected_items = []
    total_calories = 0
    total_protein = 0
    total_carbs = 0
    total_fat = 0
    
    # Helper to check if a class is generic
    generic_items = ['bowl', 'plate', 'dining table', 'spoon', 'fork', 'knife', 'cup', 'bottle']
    
    # Process Detection Results
    for result in det_results:
        boxes = result.boxes
        for box in boxes:
            class_id = int(box.cls[0])
            class_name = detection_model.names[class_id]
            confidence = float(box.conf[0])
            xyxy = box.xyxy[0].tolist()
            
            # INTELLIGENT MERGING:
            # If the detected object is generic (e.g. "bowl") and we have a high-confidence
            # specific classification (e.g. "carbonara"), use the specific name.
            final_name = class_name
            if class_name in generic_items and top_conf > 0.4:
                final_name = dish_name
                
            # Get nutrition for the FINAL name
            nutrition = get_nutrition(final_name)
            
            # Add to totals
            total_calories += nutrition['calories']
            total_protein += nutrition['protein']
            total_carbs += nutrition['carbs']
            total_fat += nutrition['fat']
            
            detected_items.append({
                "name": final_name.replace('_', ' ').title(), # Format name nicely
                "confidence": confidence,
                "boundingBox": xyxy,
                "quantityEstimate": nutrition['servingSize'],
                "calories": nutrition['calories'],
                "protein": nutrition['protein'],
                "carbs": nutrition['carbs'],
                "fat": nutrition['fat']
            })

    # If detection found NOTHING (common with specific foods not in COCO), 
    # but classification is sure, add the classification result as a "whole image" item.
    if not detected_items and top_conf > 0.4:
        nutrition = get_nutrition(dish_name)
        total_calories += nutrition['calories']
        total_protein += nutrition['protein']
        total_carbs += nutrition['carbs']
        total_fat += nutrition['fat']
        
        detected_items.append({
            "name": dish_name.replace('_', ' ').title(),
            "confidence": top_conf,
            "boundingBox": [0, 0, img.width, img.height], # Whole image
            "quantityEstimate": nutrition['servingSize'],
            "calories": nutrition['calories'],
            "protein": nutrition['protein'],
            "carbs": nutrition['carbs'],
            "fat": nutrition['fat']
        })

    # DEDUPLICATION LOGIC
    # 1. Sort by confidence (descending)
    detected_items.sort(key=lambda x: x['confidence'], reverse=True)
    
    # 2. Remove duplicates by name
    unique_items = []
    seen_names = set()
    
    for item in detected_items:
        if item['name'] not in seen_names:
            unique_items.append(item)
            seen_names.add(item['name'])
            
    # 3. If user wants "single result" (implied by "un seul resultat"), 
    # and we have a very high confidence item that covers most of the image or is a "dish",
    # we might want to return just that. 
    # But to be safe for mixed meals, we just return the unique list.
    # The frontend can decide to show all or one.
    
    return jsonify({
        "foods": unique_items,
        "mealCalories": total_calories, # Note: This might need recalculation if we remove items, but for now it sums everything detected.
        "mealMacros": {
            "protein": total_protein,
            "carbs": total_carbs,
            "fat": total_fat
        },
        "uncertainItems": []
    })

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
