from __future__ import annotations

from pydantic import BaseModel, Field, field_validator


class PredictionRequest(BaseModel):
    symptoms: list[str] = Field(..., max_length=20)

    @field_validator("symptoms")
    @classmethod
    def validate_symptoms(cls, values: list[str]) -> list[str]:
        normalized = [value.strip() for value in values if isinstance(value, str) and value.strip()]
        if not normalized:
            raise ValueError("Please enter at least one symptom")
        if len(normalized) != len(set(item.lower() for item in normalized)):
            normalized = list(dict.fromkeys(item.lower() for item in normalized))
        return normalized


class Prediction(BaseModel):
    condition: str
    confidence: float = Field(ge=0, le=1)


class PredictionResponse(BaseModel):
    predictions: list[Prediction]
    recognized_symptoms: list[str]


class ErrorResponse(BaseModel):
    detail: str

