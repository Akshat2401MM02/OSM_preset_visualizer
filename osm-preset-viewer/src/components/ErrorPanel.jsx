/**
 * ErrorPanel.jsx — Shown when a preset fetch fails.
 */
import React from 'react'
import { AlertTriangle, ExternalLink } from 'lucide-react'
import { buildGithubUrl } from '../services/presetService.js'

const ErrorPanel = ({ error, presetId }) => {
  const url = buildGithubUrl(presetId)
  return (
    <div className="flex flex-col gap-4 animate-slide-up">
      <div className="flex items-start gap-3 p-4 rounded-xl bg-danger/8 border border-danger/25">
        <AlertTriangle size={18} className="text-danger shrink-0 mt-0.5" />
        <div className="flex-1 min-w-0">
          <div className="text-[13px] font-semibold text-danger mb-1">Fetch Failed</div>
          <div className="text-[12px] text-danger/80 leading-relaxed font-mono break-all">{error}</div>
        </div>
      </div>
      <div className="flex items-center gap-3 p-3 rounded-xl bg-surface border border-border">
        <div className="flex-1 min-w-0">
          <div className="text-[9px] font-mono font-semibold uppercase tracking-widest text-text3 mb-0.5">Attempted URL</div>
          <div className="font-mono text-[11px] text-text2 break-all">{url}</div>
        </div>
        <a href={url} target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-[11px] font-mono text-accent hover:text-accent/80 transition-colors shrink-0">
          Open <ExternalLink size={11} />
        </a>
      </div>
      <div className="p-3 rounded-xl bg-surface border border-border text-[12px] text-text3 leading-relaxed">
        <strong className="text-text2">Tip:</strong> Run locally with{' '}
        <span className="font-mono text-accent">npm run dev</span> to see live GitHub fetches working without CORS restrictions.
      </div>
    </div>
  )
}
export default ErrorPanel
