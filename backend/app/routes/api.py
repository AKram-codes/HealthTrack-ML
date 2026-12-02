from __future__ import annotations

from fastapi import APIRouter, HTTPException, status

from app.ml.predict import PredictionService
from app.schemas.prediction import PredictionRequest, PredictionResponse

router = APIRouter(prefix="/api")
prediction_service = PredictionService()


@router.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok", "service": "HealthTrack AI API"}


@router.post("/predict", response_model=PredictionResponse)
def predict(request: PredictionRequest) -> PredictionResponse:
    try:
        predictions = prediction_service.predict(request.symptoms)
    except ValueError as error:
        if str(error) == "At least one symptom is required":
            raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail="Please enter at least one symptom") from error
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail="Unable to predict conditions at this time") from error
    except Exception as error:
        raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail="Unable to predict conditions at this time") from error
    return PredictionResponse(predictions=predictions, recognized_symptoms=request.symptoms)

