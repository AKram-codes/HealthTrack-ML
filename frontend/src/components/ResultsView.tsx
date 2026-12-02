import { ArrowLeft, Bookmark, CheckCircle2, Clock3, RotateCcw, ShieldCheck, Sparkles } from 'lucide-react'
import type { Prediction } from '../types'

interface ResultsViewProps {
  symptoms: string[]
  predictions: Prediction[]
  saved: boolean
  onSave: () => void
  onBack: () => void
}

export function ResultsView({ symptoms, predictions, saved, onSave, onBack }: ResultsViewProps) {
  return (
    <main className="results-page page-shell">
      <button className="back-link" type="button" onClick={onBack}><ArrowLeft size={17} /> Analyze different symptoms</button>
      <div className="results-heading">
        <div>
          <p className="eyebrow"><Sparkles size={15} /> Your health snapshot</p>
          <h1>Patterns worth exploring</h1>
          <p className="results-intro">Based on the symptoms you selected, these are the model&apos;s closest educational matches.</p>
        </div>
        <div className="result-status"><CheckCircle2 size={17} /> Analysis complete</div>
      </div>
      <section className="results-layout">
        <div className="results-main-card">
          <div className="card-header"><div><p className="card-kicker">Model suggestions</p><h2>Potential matches</h2></div><span className="confidence-label">Model confidence</span></div>
          <div className="prediction-list">
            {predictions.map((prediction, index) => {
              const percentage = Math.round(prediction.confidence * 100)
              return <article className="prediction-row" key={prediction.condition}>
                <div className="rank">0{index + 1}</div>
                <div className="prediction-content"><div className="prediction-title"><h3>{prediction.condition}</h3><span>{percentage}%</span></div><div className="confidence-track"><div className={`confidence-fill confidence-${index}`} style={{ width: `${Math.max(percentage, 2)}%` }} /></div></div>
              </article>
            })}
          </div>
          <div className="confidence-note"><ShieldCheck size={18} /><p>Confidence scores reflect how closely the model matched your inputs. They are not medically validated probabilities or a diagnosis.</p></div>
        </div>
        <aside className="results-side">
          <div className="side-card symptoms-card"><div className="side-card-title"><Clock3 size={17} /><span>Symptoms reviewed</span></div><div className="reviewed-chips">{symptoms.map((symptom) => <span key={symptom}>{symptom}</span>)}</div></div>
          <button className={`save-button ${saved ? 'saved' : ''}`} type="button" onClick={onSave} disabled={saved}>{saved ? <><CheckCircle2 size={18} /> Results saved locally</> : <><Bookmark size={18} /> Save these results</>}</button>
          <button className="side-card next-step next-step-button" type="button" onClick={onBack}><div className="next-icon"><RotateCcw size={18} /></div><div><strong>Keep exploring</strong><p>Try another combination of symptoms to compare the model&apos;s output.</p></div></button>
        </aside>
      </section>
    </main>
  )
}

