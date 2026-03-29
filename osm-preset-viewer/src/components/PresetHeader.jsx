/**
 * PresetHeader.jsx
 * ─────────────────────────────────────────────────────────────────────────────
 * The top card of the detail view. Displays:
 *   - Large icon (from catalog metadata)
 *   - Preset display name
 *   - Raw GitHub URL (proof of live data connection)
 *   - Geometry badges (point / area / line / vertex)
 *   - Inheritance badge (if a parent was resolved)
 *   - Searchable badge
 */

import React from 'react'
import { ExternalLink, Globe } from 'lucide-react'
import { buildGithubUrl } from '../services/presetService.js'

/** Small geometry or metadata badge */
const MetaBadge = ({ children, variant = 'default' }) => {
  const styles = {
    default:   'bg-accent2/15 text-accent2 border-accent2/25',
    inherited: 'bg-warn/12 text-warn border-warn/20',
    searchable:'bg-accent3/12 text-accent3 border-accent3/20',
  }
  return (
    <span className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold border ${styles[variant]}`}>
      {children}
    </span>
  )
}

/**
 * PresetHeader component
 *
 * @param {object}      props
 * @param {object}      props.presetData    - The parsed JSON for the current preset
 * @param {object|null} props.catalogEntry  - Catalog metadata (icon, color, bg)
 * @param {string}      props.selectedId    - The preset ID (e.g. "amenity/cafe")
 * @param {object|null} props.parentData    - Parent data (for inheritance badge)
 */
const PresetHeader = ({ presetData, catalogEntry, selectedId, parentData }) => {
  const githubUrl = buildGithubUrl(selectedId)
  const name      = presetData?.name || catalogEntry?.name || selectedId
  const geometry  = presetData?.geometry || []

  return (
    <div className="bg-surface border border-border rounded-xl p-5 flex items-center gap-4 animate-slide-up">
      {/* Icon */}
      <div
        className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl shrink-0 border"
        style={{
          background:   catalogEntry?.bg    || 'var(--surface2)',
          borderColor: (catalogEntry?.color || '#2a3a52') + '55',
        }}
      >
        {catalogEntry?.icon || '📌'}
      </div>

      {/* Title + meta */}
      <div className="flex-1 min-w-0">
        <h1 className="font-display text-[22px] font-extrabold tracking-tight leading-tight truncate">
          {name}
        </h1>

        {/* GitHub URL */}
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 mt-1 font-mono text-[10px] text-text3 hover:text-accent transition-colors w-fit max-w-full"
        >
          <Globe size={10} className="shrink-0" />
          <span className="truncate">{githubUrl}</span>
          <ExternalLink size={9} className="shrink-0 ml-0.5" />
        </a>

        {/* Badges */}
        <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
          {geometry.map(g => (
            <MetaBadge key={g}>{g}</MetaBadge>
          ))}

          {presetData?.searchable !== false && (
            <MetaBadge variant="searchable">searchable</MetaBadge>
          )}

          {parentData && (
            <MetaBadge variant="inherited">
              inherits: {parentData.id}
            </MetaBadge>
          )}
        </div>
      </div>

      {/* Right: preset ID chip */}
      <div className="text-right shrink-0 hidden sm:block">
        <div className="text-[10px] font-mono text-text3 mb-1">OSM Preset ID</div>
        <div className="font-mono text-[12px] text-text2 bg-surface2 border border-border px-3 py-1.5 rounded-lg">
          {selectedId}
        </div>
      </div>
    </div>
  )
}

export default PresetHeader
