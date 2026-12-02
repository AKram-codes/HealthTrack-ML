from pathlib import Path

import pytest

from app.ml.dataset import available_symptoms, load_dataset
from app.ml.predict import PredictionService
from app.ml.train import train_model


def test_dataset_loads_with_multiple_conditions():
    frame = load_dataset()
    assert len(frame) >= 50
    assert frame["condition"].nunique() >= 6
    assert len(available_symptoms(frame)) >= 30


def test_training_persists_artifacts(tmp_path: Path):
    metrics = train_model(artifact_dir=tmp_path)
    assert metrics["accuracy"] >= 0.7
    assert (tmp_path / "model.joblib").exists()
    assert (tmp_path / "encoder.joblib").exists()
    assert (tmp_path / "metrics.json").exists()


def test_prediction_returns_top_three(tmp_path: Path):
    train_model(artifact_dir=tmp_path)
    service = PredictionService(tmp_path)
    predictions = service.predict(["sneezing", "itchy eyes", "runny nose"])
    assert len(predictions) == 3
    assert all(0 <= item["confidence"] <= 1 for item in predictions)


def test_unknown_symptom_is_rejected(tmp_path: Path):
    train_model(artifact_dir=tmp_path)
    with pytest.raises(ValueError, match="No supported symptoms"):
        PredictionService(tmp_path).predict(["unknown symptom"])


def test_missing_artifacts_are_reported(tmp_path: Path):
    with pytest.raises(FileNotFoundError):
        PredictionService(tmp_path).predict(["sneezing"])

