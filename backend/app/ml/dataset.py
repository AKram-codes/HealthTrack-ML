from __future__ import annotations

from pathlib import Path

import pandas as pd

DATA_PATH = Path(__file__).parent / "data" / "symptoms.csv"


def load_dataset(path: Path = DATA_PATH) -> pd.DataFrame:
    """Load and validate the synthetic training data."""
    frame = pd.read_csv(path)
    required_columns = {"condition", "symptoms"}
    if not required_columns.issubset(frame.columns):
        raise ValueError("Dataset must contain condition and symptoms columns")
    if frame.empty:
        raise ValueError("Dataset cannot be empty")
    frame["symptom_list"] = frame["symptoms"].map(
        lambda value: [item.strip().lower() for item in str(value).split("|") if item.strip()]
    )
    if frame["symptom_list"].map(len).eq(0).any():
        raise ValueError("Each dataset row must contain at least one symptom")
    return frame


def available_symptoms(frame: pd.DataFrame | None = None) -> list[str]:
    source = frame if frame is not None else load_dataset()
    return sorted({symptom for symptoms in source["symptom_list"] for symptom in symptoms})

