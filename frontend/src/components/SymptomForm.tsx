import { ArrowRight, Check, Info, Plus, Search, X } from 'lucide-react'
import { useMemo, useState } from 'react'

interface SymptomFormProps {
  symptoms: string[]
  suggestions: string[]
  loading: boolean
  error: string
  onAdd: (symptom: string) => void
  onRemove: (symptom: string) => void
  onSubmit: () => void
}

export function SymptomForm({ symptoms, suggestions, loading, error, onAdd, onRemove, onSubmit }: SymptomFormProps) {
  const [query, setQuery] = useState('')
  const popularSymptoms = ['sneezing', 'itchy eyes', 'runny nose', 'cough', 'headache']
  const filteredSuggestions = useMemo(() => suggestions.filter((suggestion) =>
    suggestion.includes(query.trim().toLowerCase()) && !symptoms.includes(suggestion),
  ), [query, suggestions, symptoms])

  function addTypedSymptom() {
    const normalized = query.trim().toLowerCase()
    if (normalized) onAdd(normalized)
    setQuery('')
  }

  return (
    <form className="symptom-form" onSubmit={(event) => { event.preventDefault(); onSubmit() }}>
      <div className="field-label-row">
        <label htmlFor="symptom-search">What are you experiencing?</label>
        <span className="optional-label">Select all that apply</span>
      </div>
      <div className="search-field-wrap">
        <Search size={18} aria-hidden="true" />
        <input
          id="symptom-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && query.trim()) { event.preventDefault(); addTypedSymptom() }
          }}
          placeholder="Search or type a symptom"
          autoComplete="off"
        />
        {query && <button type="button" className="clear-input" onClick={() => setQuery('')} aria-label="Clear search"><X size={16} /></button>}
      </div>
      {query && (
        <div className="suggestion-list" role="listbox" aria-label="Symptom suggestions">
          {filteredSuggestions.length > 0 ? filteredSuggestions.map((suggestion) => (
            <button key={suggestion} type="button" role="option" onClick={() => { onAdd(suggestion); setQuery('') }}><Plus size={15} /> {suggestion}</button>
          )) : <span className="no-suggestions">No supported symptoms match that search.</span>}
        </div>
      )}
      <div className="quick-picks">
        <span>Popular:</span>
        {popularSymptoms.filter((suggestion) => suggestions.includes(suggestion) && !symptoms.includes(suggestion)).map((suggestion) => (
          <button type="button" key={suggestion} onClick={() => onAdd(suggestion)}>{suggestion}</button>
        ))}
      </div>
      <div className="selected-area" aria-live="polite">
        {symptoms.length === 0 ? (
          <div className="empty-selection"><Info size={17} /> Your selected symptoms will appear here</div>
        ) : (
          <div className="selected-chips">
            {symptoms.map((symptom) => <span className="symptom-chip" key={symptom}><Check size={14} /> {symptom}<button type="button" onClick={() => onRemove(symptom)} aria-label={`Remove ${symptom}`}><X size={14} /></button></span>)}
          </div>
        )}
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="primary-button submit-button" type="submit" disabled={loading}>
        {loading ? <><span className="spinner" aria-hidden="true" /> Analyzing your symptoms...</> : <>Analyze symptoms <ArrowRight size={18} /></>}
      </button>
      <p className="form-note"><Info size={14} /> This takes about 10 seconds and uses an educational ML model.</p>
    </form>
  )
}

