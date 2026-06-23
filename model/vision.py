import cv2
import numpy as np
from PIL import Image
import io


def analyze_image(image_bytes: bytes) -> dict:
    img = _load(image_bytes)
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

    anomaly_score, anomaly_map = _anomaly_score(gray)
    edges = _edge_density(gray)
    brightness = float(np.mean(gray))

    return {
        "anomaly_score": round(anomaly_score, 4),
        "anomaly_detected": anomaly_score > 0.15,
        "edge_density": round(edges, 4),
        "brightness": round(brightness, 2),
        "resolution": {"width": img.shape[1], "height": img.shape[0]},
    }


def _load(image_bytes: bytes) -> np.ndarray:
    pil = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    return cv2.cvtColor(np.array(pil), cv2.COLOR_RGB2BGR)


def _anomaly_score(gray: np.ndarray) -> tuple[float, np.ndarray]:
    blurred = cv2.GaussianBlur(gray, (21, 21), 0)
    diff = cv2.absdiff(gray, blurred).astype(float)
    score = float(diff.mean() / 255.0)
    return score, diff


def _edge_density(gray: np.ndarray) -> float:
    edges = cv2.Canny(gray, 50, 150)
    return float(edges.mean() / 255.0)
