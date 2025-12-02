# Training a Custom Food Detection Model for CaloriVision
This guide explains how to fine-tune the YOLOv8 model for high-accuracy food detection using a custom dataset (like Food-101).

## 1. Prerequisites
- Python 3.8+
- GPU with CUDA support (Recommended for faster training)
- `ultralytics` library installed (`pip install ultralytics`)

## 2. Dataset Preparation
To train a robust model, you need a large dataset. We recommend **Food-101** or **UECFOOD256**.

### Automatic Download & Setup
The `train.py` script provided in this folder is a template. To use it with a real dataset:

1.  **Download the Dataset**:
    You can download Food-101 from [Kaggle](https://www.kaggle.com/datasets/dansbecker/food-101) or use the `torchvision` or `tensorflow_datasets` loaders to extract images.

2.  **Format for YOLO**:
    YOLOv8 requires data in a specific folder structure with a `data.yaml` file:
    ```
    /datasets
      /food101
        /train
          /images
          /labels
        /val
          /images
          /labels
    ```
    The `data.yaml` file should look like this:
    ```yaml
    path: ../datasets/food101  # dataset root dir
    train: train/images  # train images (relative to 'path') 
    val: val/images  # val images (relative to 'path')
    
    names:
      0: apple pie
      1: baby back ribs
      2: baklava
      ...
    ```

## 3. Training the Model
Run the training script:
```bash
python train.py
```
Or run the command directly:
```python
from ultralytics import YOLO

# Load a model
model = YOLO('yolov8n.pt')  # load a pretrained model (recommended for training)

# Train the model
results = model.train(data='path/to/your/data.yaml', epochs=100, imgsz=640)
```

## 4. Exporting the Model
After training, the best model is saved as `best.pt` in the `runs/detect/train/weights` directory.
You can export it to other formats:
```python
model.export(format='onnx')
# or
model.export(format='tfjs')
```

## 5. Integration
Place the trained `best.pt` file in the `python-service` directory and update `app.py` to load it:
```python
detection_model = YOLO('best.pt')
```
This will instantly upgrade your application to use the fine-tuned model.
