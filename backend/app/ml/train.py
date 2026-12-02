from __future__ import annotations

import argparse
import json
from pathlib import Path

import joblib
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report, f1_score, precision_score, recall_score
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import MultiLabelBinarizer

from .dataset import DATA_PATH, load_dataset

ARTIFACT_DIR = Path(__file__).parent / "artifacts"
MODEL_PATH = ARTIFACT_DIR / "model.joblib"
ENCODER_PATH = ARTIFACT_DIR / "encoder.joblib"
METRICS_PATH = ARTIFACT_DIR / "metrics.json"


def train_model(data_path: Path = DATA_PATH, artifact_dir: Path = ARTIFACT_DIR) -> dict:
    frame = load_dataset(data_path)
    encoder = MultiLabelBinarizer()
    features = encoder.fit_transform(frame["symptom_list"])
    labels = frame["condition"].to_numpy()
    train_x, test_x, train_y, test_y = train_test_split(
        features,
        labels,
        test_size=0.25,
        random_state=42,
        stratify=labels,
    )
    model = LogisticRegression(max_iter=2000, random_state=42, solver="lbfgs")
    model.fit(train_x, train_y)
    predictions = model.predict(test_x)
    metrics = {
        "dataset_rows": int(len(frame)),
        "condition_count": int(frame["condition"].nunique()),
        "symptom_count": int(len(encoder.classes_)),
        "train_rows": int(len(train_y)),
        "test_rows": int(len(test_y)),
        "accuracy": float(accuracy_score(test_y, predictions)),
        "precision_weighted": float(precision_score(test_y, predictions, average="weighted", zero_division=0)),
        "recall_weighted": float(recall_score(test_y, predictions, average="weighted", zero_division=0)),
        "f1_weighted": float(f1_score(test_y, predictions, average="weighted", zero_division=0)),
        "classification_report": classification_report(test_y, predictions, output_dict=True, zero_division=0),
    }
    artifact_dir.mkdir(parents=True, exist_ok=True)
    joblib.dump(model, artifact_dir / MODEL_PATH.name)
    joblib.dump(encoder, artifact_dir / ENCODER_PATH.name)
    (artifact_dir / METRICS_PATH.name).write_text(json.dumps(metrics, indent=2), encoding="utf-8")
    return metrics


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Train the HealthTrack AI symptom model")
    parser.add_argument("--data", type=Path, default=DATA_PATH)
    parser.add_argument("--artifacts", type=Path, default=ARTIFACT_DIR)
    args = parser.parse_args()
    result = train_model(args.data, args.artifacts)
    print(json.dumps(result, indent=2))

