import { Activity } from 'lucide-react'

export function Brand() {
  return (
    <a className="brand" href="/" aria-label="HealthTrack AI home">
      <span className="brand-mark" aria-hidden="true"><Activity size={21} strokeWidth={2.5} /></span>
      <span>
        <strong>HealthTrack</strong><em>AI</em>
      </span>
    </a>
  )
}

