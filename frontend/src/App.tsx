import { useEffect, useMemo, useState } from 'react'
import { HomePage } from './pages/HomePage'
import { ResultsView } from './components/ResultsView'
import { predictSymptoms } from './services/api'
import type { Prediction, SavedResult } from './types'
import './styles.css'

const AVAILABLE_SYMPTOMS = [
  'abdominal pain', 'blurred vision', 'body aches', 'chest tightness', 'chills', 'clear mucus', 'cough',
  'dehydration', 'diarrhea', 'difficulty breathing', 'difficulty concentrating', 'dizziness', 'dry cough',
  'dull headache', 'fatigue', 'fever', 'headache', 'high fever', 'irritability', 'itchy eyes', 'itchy throat',
  'light sensitivity', 'loss of appetite', 'mild fever', 'mild headache', 'muscle aches', 'nasal congestion',
  'nausea', 'neck tension', 'night cough', 'one-sided headache', 'postnasal drip', 'pressure headache',
  'rapid breathing', 'runny nose', 'scalp tenderness', 'scratchy throat', 'severe headache',
  'shortness of breath', 'shoulder tension', 'sinus pressure', 'sneezing', 'sore throat', 'sound sensitivity',
  'stomach cramps', 'stress', 'throbbing headache', 'visual aura', 'vomiting', 'watery eyes', 'weakness', 'wheezing',
]

export default function App() {
  const [symptoms, setSymptoms] = useState<string[]>([])
  const [predictions, setPredictions] = useState<Prediction[]>([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [view, setView] = useState<'home' | 'results'>('home')
  const [saved, setSaved] = useState(false)
  const [savedResult, setSavedResult] = useState<SavedResult | null>(null)

  useEffect(() => {
    const stored = localStorage.getItem('healthtrack-saved-result')
    if (!stored) return
    try {
      const result = JSON.parse(stored) as SavedResult
      if (result.symptoms.length > 0 && result.predictions.length >= 3) {
        setSavedResult(result)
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
    setSavedResult(result)
    setSaved(true)
  }

  function openSavedResult() {
    if (!savedResult) return
    setSymptoms(savedResult.symptoms)
    setPredictions(savedResult.predictions)
    setSaved(true)
    setView('results')
  }

  function returnHome() {
    setView('home')
    setPredictions([])
    setError('')
  }

  return view === 'results'
    ? <ResultsView symptoms={symptoms} predictions={predictions} saved={saved} onSave={saveResults} onBack={returnHome} />
    : <HomePage symptoms={symptoms} suggestions={suggestions} loading={loading} error={error} savedResult={savedResult} onAdd={addSymptom} onRemove={removeSymptom} onSubmit={analyzeSymptoms} onOpenSavedResult={openSavedResult} />
}

