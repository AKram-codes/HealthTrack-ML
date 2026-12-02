from __future__ import annotations

from pathlib import Path

import joblib

from .train import ARTIFACT_DIR, ENCODER_PATH, MODEL_PATH


class PredictionService:
    def __init__(self, artifact_dir: Path = ARTIFACT_DIR):
        self.artifact_dir = artifact_dir
        self.model_path = artifact_dir / MODEL_PATH.name
        self.encoder_path = artifact_dir / ENCODER_PATH.name
        self._model = None
        self._encoder = None

    def _load_artifacts(self) -> None:
        if self._model is None or self._encoder is None:
            if not self.model_path.exists() or not self.encoder_path.exists():
                raise FileNotFoundError("Model artifacts are unavailable")
            self._model = joblib.load(self.model_path)
            self._encoder = joblib.load(self.encoder_path)

    def predict(self, symptoms: list[str], limit: int = 3) -> list[dict[str, float | str]]:
        cleaned = [symptom.strip().lower() for symptom in symptoms if symptom and symptom.strip()]
        if not cleaned:
            raise ValueError("At least one symptom is required")
        self._load_artifacts()
        known = set(self._encoder.classes_)
        recognized = [symptom for symptom in cleaned if symptom in known]
        if not recognized:
            raise ValueError("No supported symptoms were provided")
        encoded = self._encoder.transform([recognized])
        probabilities = self._model.predict_proba(encoded)[0]
        ranked = sorted(
            zip(self._model.classes_, probabilities),
            key=lambda pair: float(pair[1]),
            reverse=True,
        )[:limit]
        return [
            {"condition": str(condition), "confidence": round(float(score), 4)}
            for condition, score in ranked
        ]

