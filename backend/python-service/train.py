from ultralytics import YOLO

def train_food_model():
    # Load a model
    model = YOLO('yolov8n.pt')  # load a pretrained model (recommended for training)

    # Train the model
    # We use the 'food101' dataset configuration if available in Ultralytics, 
    # or a custom yaml. Ultralytics supports auto-downloading some datasets.
    # If not, we would point to a 'data.yaml' file.
    
    print("Starting training on Food-101 dataset...")
    print("Note: This requires significant GPU resources and time.")
    
    # Example command to train on a dataset (placeholder 'coco8.yaml' -> replace with food dataset)
    # To train on Food-101 properly, you need to download it and create a data.yaml
    # For this script, we'll demonstrate the command structure.
    
    # results = model.train(data='coco128.yaml', epochs=100, imgsz=640)
    
    # To actually train on food data, you would typically use:
    # results = model.train(data='path/to/food-dataset.yaml', epochs=50, imgsz=640)
    
    print("Training script template created. To run real training:")
    print("1. Download a food dataset (e.g. Food-101) in YOLO format.")
    print("2. Create a dataset.yaml file pointing to train/val images.")
    print("3. Run: model.train(data='dataset.yaml', epochs=100)")

if __name__ == '__main__':
    train_food_model()
