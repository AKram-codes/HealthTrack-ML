import type { PredictionResponse } from '../types'

const API_URL = import.meta.env.VITE_API_URL ?? 'http://127.0.0.1:8000'

export async function predictSymptoms(symptoms: string[]): Promise<PredictionResponse> {
  let response: Response
  try {
    response = await fetch(`${API_URL}/api/predict`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ symptoms }),
    })
  } catch {
    throw new Error('Unable to predict conditions at this time')
  }

  let body: unknown
  try {
    body = await response.json()
  } catch {
    throw new Error('Unable to predict conditions at this time')
  }

  if (!response.ok) {
    const detail = typeof body === 'object' && body !== null && 'detail' in body
      ? String(body.detail)
      : 'Unable to predict conditions at this time'
    throw new Error(detail)
  }

  if (!isPredictionResponse(body)) {
    throw new Error('Unable to predict conditions at this time')
  }
  return body
}

function isPredictionResponse(value: unknown): value is PredictionResponse {
  if (typeof value !== 'object' || value === null || !('predictions' in value)) return false
  const predictions = value.predictions
  return Array.isArray(predictions) && predictions.length >= 3 && predictions.every((prediction) => {
    if (typeof prediction !== 'object' || prediction === null) return false
    return 'condition' in prediction && typeof prediction.condition === 'string'
      && 'confidence' in prediction && typeof prediction.confidence === 'number'
  })
}

