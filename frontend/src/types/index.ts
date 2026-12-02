export interface Prediction {
  condition: string
  confidence: number
}

export interface PredictionResponse {
  predictions: Prediction[]
  recognized_symptoms: string[]
}

export interface SavedResult {
  symptoms: string[]
  predictions: Prediction[]
  savedAt: string
}

