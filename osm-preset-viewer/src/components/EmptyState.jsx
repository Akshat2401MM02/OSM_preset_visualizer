/**
 * EmptyState.jsx
 * Shown in the main panel when no preset has been selected yet.
 */

import React from 'react'
import { Map, Zap, GitBranch, Database, Code2 } from 'lucide-react'

const Feature = ({ icon: Icon, color, title, desc }) => (
  <div className="flex items-start gap-3 p-3 rounded-xl bg-surface border border-border">
    <div
      className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border mt-0.5"
      style={{ background: color + '18', borderColor: color + '33' }}
    >
      <Icon size={14} style={{ color }} />
    </div>
    <div>
      <div className="text-[12px] font-semibold text-text">{title}</div>
      <div className="text-[11px] text-text3 mt-0.5 leading-relaxed">{desc}</div>
    </div>
  </div>
)

const EmptyState = () => (
  <div className="flex flex-col items-center justify-center h-full gap-8 px-8 py-12 animate-fade-in">
    <div className="text-center">
      <div className="w-16 h-16 rounded-2xl bg-accent/10 border border-accent/25 flex items-center justify-center mx-auto mb-4">
        <Map size={28} className="text-accent" />
      </div>
      <h2 className="font-display text-[26px] font-extrabold tracking-tight text-text">
        Select a Preset
      </h2>
      <p className="text-text3 text-[13px] mt-2 max-w-sm leading-relaxed">
        Choose any preset from the sidebar to explore its tags, fields, and
        inheritance chain — fetched live from the{' '}
        <span className="font-mono text-accent">id-tagging-schema</span> GitHub repo.
      </p>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-xl">
      <Feature icon={Database} color="#22d3ee" title="Intelligent Caching"   desc="Map-based cache — first fetch is live, every repeat is instant." />
      <Feature icon={GitBranch} color="#f59e0b" title="Inheritance Engine"   desc="Automatically resolves and labels parent fields and tags." />
      <Feature icon={Zap}       color="#818cf8" title="Fuzzy Search"         desc="Type 'Cfe' to find 'Café' — no exact match needed." />
      <Feature icon={Code2}     color="#34d399" title="Developer Mode"       desc="Toggle raw JSON side-by-side with the visual UI." />
    </div>
  </div>
)

export default EmptyState
