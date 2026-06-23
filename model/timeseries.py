import numpy as np
from sklearn.ensemble import IsolationForest


def detect_anomalies(
    values: np.ndarray,
    timestamps: list[str] | None = None,
    contamination: float = 0.05,
) -> dict:
    if len(values) < 10:
        return {"error": "Need at least 10 data points"}

    X = values.reshape(-1, 1)
    model = IsolationForest(contamination=contamination, random_state=42)
    labels = model.fit_predict(X)
    scores = model.decision_function(X)

    anomaly_indices = [int(i) for i, l in enumerate(labels) if l == -1]

    result = {
        "total_points": len(values),
        "anomaly_count": len(anomaly_indices),
        "anomaly_indices": anomaly_indices,
        "anomaly_rate": round(len(anomaly_indices) / len(values), 4),
        "stats": {
            "mean": round(float(values.mean()), 4),
            "std": round(float(values.std()), 4),
            "min": round(float(values.min()), 4),
            "max": round(float(values.max()), 4),
        },
    }

    if timestamps and len(timestamps) == len(values):
        result["anomaly_timestamps"] = [timestamps[i] for i in anomaly_indices]

    return result
