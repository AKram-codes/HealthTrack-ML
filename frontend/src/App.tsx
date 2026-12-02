import { useEffect, useMemo, useState } from 'react'
import { HomePage } from './pages/HomePage'
import { ResultsView } from './components/ResultsView'
import { predictSymptoms } from './services/api'
import type { Prediction, SavedResult } from './types'
import './styles.css'

const AVAILABLE_SYMPTOMS = [
  'abdominal pain', 'body aches', 'cough', 'dizziness', 'fatigue', 'fever', 'headache',
  'itchy eyes', 'light sensitivity', 'mild fever', 'nausea', 'nasal congestion', 'neck tension',
  'runny nose', 'shortness of breath', 'sneezing', 'sore throat', 'stomach cramps', 'vomiting', 'wheezing',
]

export default function App() {
  const [symptoms, setSymptoms] = useState<string[]>([])
  const [predictions, setPredictions] = useState<Prediction[]>([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [view, setView] = useState<'home' | 'results'>('home')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem('healthtrack-saved-result')
    if (!stored) return
    try {
      const result = JSON.parse(stored) as SavedResult
      if (result.symptoms.length > 0 && result.predictions.length >= 3) {
        setSymptoms(result.symptoms)
        setPredictions(result.predictions)
        setView('results')
        setSaved(true)
      }
    } catch {
      localStorage.removeItem('healthtrack-saved-result')
    }
  }, [])

  const suggestions = useMemo(() => AVAILABLE_SYMPTOMS, [])

  function addSymptom(symptom: string) {
    setSymptoms((current) => current.includes(symptom) ? current : [...current, symptom])
    setError('')
  }

  function removeSymptom(symptom: string) {
    setSymptoms((current) => current.filter((item) => item !== symptom))
  }

  async function analyzeSymptoms() {
    if (symptoms.length === 0) {
      setError('Please enter at least one symptom')
      return
    }
    setLoading(true)
    setError('')
    try {
      const result = await predictSymptoms(symptoms)
      setPredictions(result.predictions)
      setView('results')
      setSaved(false)
    } catch (requestError) {
      const message = requestError instanceof Error ? requestError.message : 'Unable to predict conditions at this time'
      setError(message === 'Please enter at least one symptom' ? message : 'Unable to predict conditions at this time')
    } finally {
      setLoading(false)
    }
  }

  function saveResults() {
    const result: SavedResult = { symptoms, predictions, savedAt: new Date().toISOString() }
    localStorage.setItem('healthtrack-saved-result', JSON.stringify(result))
    setSaved(true)
  }

  function returnHome() {
    setView('home')
    setPredictions([])
    setSaved(false)
    setError('')
  }

  return view === 'results'
    ? <ResultsView symptoms={symptoms} predictions={predictions} saved={saved} onSave={saveResults} onBack={returnHome} />
    : <HomePage symptoms={symptoms} suggestions={suggestions} loading={loading} error={error} onAdd={addSymptom} onRemove={removeSymptom} onSubmit={analyzeSymptoms} />
}

