import { Bookmark, BrainCircuit, LockKeyhole, ShieldCheck, Sparkles, Stethoscope } from 'lucide-react'
import { useState } from 'react'
import { Brand } from '../components/Brand'
import { SavedResultsPanel } from '../components/SavedResultsPanel'
import { SymptomForm } from '../components/SymptomForm'
import type { SavedResult } from '../types'

interface HomePageProps {
  symptoms: string[]
  suggestions: string[]
  loading: boolean
  error: string
  onAdd: (symptom: string) => void
  onRemove: (symptom: string) => void
  onSubmit: () => void
  savedResult: SavedResult | null
  onOpenSavedResult: () => void
}

export function HomePage({ savedResult, onOpenSavedResult, ...formProps }: HomePageProps) {
  const [showSavedResults, setShowSavedResults] = useState(false)

  return <div className="app-frame">
    <header className="topbar page-shell"><Brand /><div className="topbar-actions"><button className="saved-results-trigger" type="button" onClick={() => setShowSavedResults((current) => !current)}><Bookmark size={15} /> Saved results <span>{savedResult ? 1 : 0}</span></button><div className="topbar-note"><LockKeyhole size={14} /> Private by design</div></div></header>
    {showSavedResults && <SavedResultsPanel result={savedResult} onOpen={onOpenSavedResult} onClose={() => setShowSavedResults(false)} />}
    <main className="home-page page-shell">
      <section className="hero-copy"><div className="hero-badge"><span className="pulse-dot" /> Educational health insights</div><h1>Understand your symptoms.<br /><span>Move forward with clarity.</span></h1><p>HealthTrack AI helps you organize what you&apos;re feeling and explore potential patterns using a transparent, educational machine learning model.</p></section>
      <section className="workspace-grid">
        <div className="input-card"><div className="card-topline"><div className="step-badge">01</div><div><p className="card-kicker">Start with what you know</p><h2>Tell us how you feel</h2></div></div><SymptomForm {...formProps} /></div>
        <div className="trust-panel"><div className="trust-panel-glow" /><div className="trust-icon"><BrainCircuit size={23} /></div><h2>A thoughtful first step</h2><p>Your symptoms are compared with patterns in a small, synthetic dataset. The result is a conversation starter, not a clinical conclusion.</p><div className="trust-items"><div><ShieldCheck size={18} /><span>Educational and transparent</span></div><div><LockKeyhole size={18} /><span>Your entries stay in your browser</span></div><div><Stethoscope size={18} /><span>Designed to support better questions</span></div></div><div className="model-pill"><Sparkles size={15} /> Powered by a trained ML classifier</div></div>
      </section>
      <section className="feature-strip"><div><span className="feature-icon"><ShieldCheck size={18} /></span><div><strong>Clear by default</strong><span>Simple confidence explanations</span></div></div><div><span className="feature-icon"><BrainCircuit size={18} /></span><div><strong>Model-led insights</strong><span>Predictions from real inference</span></div></div><div><span className="feature-icon"><LockKeyhole size={18} /></span><div><strong>Local and private</strong><span>No account or health database</span></div></div></section>
    </main>
    <footer className="footer page-shell">HealthTrack AI provides educational health information only. It does not diagnose medical conditions or replace professional medical advice. Consult a qualified healthcare professional for medical concerns.</footer>
  </div>
}

