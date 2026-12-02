from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health_endpoint():
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_prediction_endpoint_returns_model_predictions():
    response = client.post("/api/predict", json={"symptoms": ["sneezing", "itchy eyes", "runny nose"]})
    assert response.status_code == 200
    body = response.json()
    assert len(body["predictions"]) == 3
    assert all("condition" in item and "confidence" in item for item in body["predictions"])


def test_empty_symptoms_returns_exact_message():
    response = client.post("/api/predict", json={"symptoms": []})
    assert response.status_code == 422
    assert response.json()["detail"] == "Please enter at least one symptom"


def test_malformed_request_is_rejected():
    response = client.post("/api/predict", json={"symptoms": "sneezing"})
    assert response.status_code == 422


def test_unknown_symptoms_return_prediction_failure_message():
    response = client.post("/api/predict", json={"symptoms": ["not a symptom"]})
    assert response.status_code == 422
    assert response.json()["detail"] == "Unable to predict conditions at this time"

