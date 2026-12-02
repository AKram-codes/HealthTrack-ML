import { Bookmark, CheckCircle2, Clock3, ExternalLink, X } from 'lucide-react'
import type { SavedResult } from '../types'

interface SavedResultsPanelProps {
  result: SavedResult | null
  onOpen: () => void
  onClose: () => void
}

export function SavedResultsPanel({ result, onOpen, onClose }: SavedResultsPanelProps) {
  return (
    <section className="saved-results-panel page-shell" aria-label="Saved results">
      <div className="saved-results-header">
        <div>
          <p className="eyebrow"><Bookmark size={15} /> Saved locally</p>
          <h2>Your saved results</h2>
        </div>
        <button className="panel-close" type="button" onClick={onClose} aria-label="Close saved results"><X size={17} /></button>
      </div>
      {result ? (
        <div className="saved-result-content">
          <div className="saved-result-meta"><span><Clock3 size={14} /> Saved {new Date(result.savedAt).toLocaleDateString()}</span><span><CheckCircle2 size={14} /> {result.predictions.length} model matches</span></div>
          <div className="saved-result-columns">
            <div><p className="saved-label">Symptoms reviewed</p><div className="reviewed-chips">{result.symptoms.map((symptom) => <span key={symptom}>{symptom}</span>)}</div></div>
            <div><p className="saved-label">Top match</p><strong className="saved-top-match">{result.predictions[0]?.condition}</strong><span className="saved-confidence">{Math.round((result.predictions[0]?.confidence ?? 0) * 100)}% model confidence</span></div>
          </div>
          <button className="saved-view-button" type="button" onClick={onOpen}><ExternalLink size={16} /> View full results</button>
        </div>
      ) : (
        <div className="saved-empty"><Bookmark size={19} /><p>No saved results yet. Save an analysis to find it here.</p></div>
      )}
    </section>
  )
}

