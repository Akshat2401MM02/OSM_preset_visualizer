/**
 * Topbar.jsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Application header. Contains:
 *   - Logo / app title
 *   - Network status indicator (idle / fetching / live / cached / error)
 *   - Cache stats pill
 *   - Visual ↔ Dev Mode toggle
 */

import React from 'react'
import { Map, Layers, Code2, Database } from 'lucide-react'

/** Network status configuration map */
const STATUS_CONFIG = {
  idle:     { label: 'Ready',                cls: 'status-idle',     dot: '○' },
  fetching: { label: 'Fetching from GitHub…', cls: 'status-fetching', dot: '◉', pulse: true },
  live:     { label: 'Loaded from GitHub',   cls: 'status-live',     dot: '●' },
  cached:   { label: 'Loaded from Cache',    cls: 'status-cached',   dot: '●' },
  error:    { label: 'Fetch Failed',         cls: 'status-error',    dot: '✕' },
}

/**
 * StatusPill — Shows the current network status with colour-coded styling.
 */
const StatusPill = ({ status }) => {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.idle

  const baseStyle = 'flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono font-semibold tracking-wide border transition-all duration-300 select-none'

  const variantStyle = {
    'status-idle':     'bg-surface2 text-text3 border-border',
    'status-fetching': 'bg-cyan-500/10 text-accent border-accent/30',
    'status-live':     'bg-emerald-500/10 text-accent3 border-accent3/30',
    'status-cached':   'bg-emerald-500/10 text-accent3 border-accent3/30',
    'status-error':    'bg-red-500/10 text-danger border-danger/30',
  }[cfg.cls] || ''

  return (
    <div className={`${baseStyle} ${variantStyle} ${cfg.pulse ? 'animate-status-pulse' : ''}`}>
      <span className="text-[10px]">{cfg.dot}</span>
      <span>{cfg.label}</span>
    </div>
  )
}

/**
 * CachePill — Shows how many presets are stored in the in-memory cache.
 */
const CachePill = ({ size }) => {
  if (size === 0) return null
  return (
    <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-surface2 border border-border text-xs font-mono text-text3">
      <Database size={11} />
      <span>Cache: {size} preset{size !== 1 ? 's' : ''}</span>
    </div>
  )
}

/**
 * DevModeToggle — Visual ↔ Dev Mode switch.
 */
const DevModeToggle = ({ devMode, onToggle }) => (
  <div className="flex items-center gap-1 p-1 bg-surface2 border border-border rounded-lg">
    <button
      onClick={() => onToggle(false)}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all duration-200 ${
        !devMode
          ? 'bg-accent text-bg shadow-sm'
          : 'text-text2 hover:text-text'
      }`}
    >
      <Layers size={12} />
      Visual
    </button>
    <button
      onClick={() => onToggle(true)}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all duration-200 ${
        devMode
          ? 'bg-accent text-bg shadow-sm'
          : 'text-text2 hover:text-text'
      }`}
    >
      <Code2 size={12} />
      Dev Mode
    </button>
  </div>
)

/**
 * Topbar component
 *
 * @param {object}   props
 * @param {string}   props.status    - Network status string
 * @param {number}   props.cacheSize - Number of cached presets
 * @param {boolean}  props.devMode   - Whether dev mode is active
 * @param {Function} props.onDevModeToggle - Toggle dev mode
 */
const Topbar = ({ status, cacheSize, devMode, onDevModeToggle }) => {
  return (
    <header className="col-span-2 flex items-center justify-between px-5 bg-surface border-b border-border h-[52px] z-10 gap-4">
      {/* Logo */}
      <div className="flex items-center gap-2.5 font-display font-extrabold text-[15px] tracking-tight shrink-0">
        <div className="w-7 h-7 rounded-lg bg-accent/15 border border-accent/30 flex items-center justify-center">
          <Map size={14} className="text-accent" />
        </div>
        <span>
          OSM Preset{' '}
          <span className="text-accent">Viewer</span>
        </span>
        <span className="text-[10px] font-mono font-normal text-text3 bg-surface2 border border-border px-2 py-0.5 rounded-full ml-1">
          GSoC 2026
        </span>
      </div>

      {/* Center: status */}
      <div className="flex items-center gap-2 flex-1 justify-center">
        <StatusPill status={status} />
        <CachePill size={cacheSize} />
      </div>

      {/* Right: Dev mode toggle */}
      <DevModeToggle devMode={devMode} onToggle={onDevModeToggle} />
    </header>
  )
}

export default Topbar
