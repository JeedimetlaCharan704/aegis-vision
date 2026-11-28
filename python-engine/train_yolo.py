"""
AegisVision - YOLOv11 Defect Detection Training Pipeline
Academic Computer Vision Model Training & Benchmark Script
"""

import os
import torch
from ultralytics import YOLO

def train_defect_detector(
    data_yaml="dataset/cardd.yaml",
    model_size="yolo11s.pt",
    epochs=50,
    imgsz=640,
    batch=16,
    project="runs/aegis_defect_detect"
):
    print(f"[*] Initializing AegisVision CV Model: {model_size}")
    print(f"[*] PyTorch Device: {'CUDA' if torch.cuda.is_available() else 'CPU'}")

    # Load pre-trained YOLOv11 checkpoint
    model = YOLO(model_size)

    # Train the model on damage defect dataset (e.g. CarDD / Infrastructure Defect)
    results = model.train(
        data=data_yaml,
        epochs=epochs,
        imgsz=imgsz,
        batch=batch,
        project=project,
        name="experiment_v1",
        augment=True,
        save=True,
        plots=True,
        optimizer="AdamW",
        lr0=0.001
    )

    print("\n[+] Training Complete!")
    print(f"[+] Metrics mAP50: {results.box.map50:.4f}")
    print(f"[+] Metrics mAP50-95: {results.box.map:.4f}")
    
    # Save optimized model export
    model.export(format="onnx")
    print("[+] Model exported to ONNX format for low-latency inference.")
    return results

if __name__ == "__main__":
    print("=== AegisVision Computer Vision Training Harness ===")
    # train_defect_detector()
