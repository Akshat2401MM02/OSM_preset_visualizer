/**
 * Sidebar.jsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Left sidebar containing:
 *   - Fuzzy search input (searches both preset ID and display name)
 *   - Preset list grouped by category (amenity, shop, tourism, …)
 *   - Active selection highlight
 *   - Cache hit indicator (green dot) on cached presets
 *   - Fuzzy match score badge when searching
 *
 * The fuzzy search is powered by src/services/fuzzySearch.js (no deps).
 */

import React, { useState, useMemo } from 'react'
import { Search, Zap } from 'lucide-react'
import { PRESET_CATALOG, groupByCategory } from '../data/presetCatalog.js'
import { fuzzySearchPresets, getHighlightSegments } from '../services/fuzzySearch.js'
import { isCached } from '../services/presetService.js'

/** Render a string with fuzzy match characters bolded */
const HighlightedText = ({ query, text, className = '' }) => {
  if (!query?.trim()) return <span className={className}>{text}</span>

  const segments = getHighlightSegments(query, text)
  return (
    <span className={className}>
      {segments.map((seg, i) =>
        seg.highlight
          ? <strong key={i} className="text-accent font-bold">{seg.text}</strong>
          : <span key={i}>{seg.text}</span>
      )}
    </span>
  )
}

/** Single preset row in the sidebar list */
const PresetItem = ({ preset, isActive, isCachedPreset, query, onClick }) => (
  <button
    onClick={() => onClick(preset.id)}
    className={`
      w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left
      transition-all duration-150 border
      ${isActive
        ? 'bg-accent/10 border-accent/30 text-accent'
        : 'border-transparent hover:bg-surface2 hover:border-border text-text2 hover:text-text'
      }
    `}
  >
    {/* Icon */}
    <div
      className="w-7 h-7 rounded-md flex items-center justify-center text-sm shrink-0 border"
      style={{
        background: preset.bg,
        borderColor: preset.color + '44',
      }}
    >
      {preset.icon}
    </div>

    {/* Labels */}
    <div className="flex-1 min-w-0">
      <div className="font-mono text-[11px] leading-tight truncate">
        <HighlightedText query={query} text={preset.id} />
      </div>
      <div className={`text-[11px] mt-0.5 truncate ${isActive ? 'text-accent/70' : 'text-text3'}`}>
        <HighlightedText query={query} text={preset.name} />
      </div>
    </div>

    {/* Indicators */}
    <div className="flex items-center gap-1 shrink-0">
      {/* Cache hit dot */}
      {isCachedPreset && (
        <div
          className="w-1.5 h-1.5 rounded-full bg-accent3"
          title="Cached — will load instantly"
        />
      )}
      {/* Fuzzy match score badge */}
      {query && preset.matchScore < 1 && (
        <span className="text-[9px] font-mono text-accent2 bg-accent2/10 px-1 py-0.5 rounded">
          {Math.round(preset.matchScore * 100)}%
        </span>
      )}
    </div>
  </button>
)

/** Category group header */
const CategoryHeader = ({ label, count }) => (
  <div className="flex items-center justify-between px-2 pt-3 pb-1">
    <span className="text-[10px] font-mono font-semibold uppercase tracking-widest text-text3">
      {label}
    </span>
    <span className="text-[10px] font-mono text-text3 bg-surface2 px-1.5 py-0.5 rounded">
      {count}
    </span>
  </div>
)

/**
 * Sidebar component
 *
 * @param {object}   props
 * @param {string}   props.selectedId  - Currently selected preset ID
 * @param {Function} props.onSelect    - Callback when a preset is clicked
 * @param {number}   props.cacheSize   - Used to re-render cache indicators (not used directly)
 */
const Sidebar = ({ selectedId, onSelect, cacheSize }) => {
  const [query, setQuery] = useState('')

  // Run fuzzy search on every keystroke
  const searchResults = useMemo(
    () => fuzzySearchPresets(query, PRESET_CATALOG),
    [query]
  )

  // Group results by category for display
  const grouped = useMemo(
    () => groupByCategory(searchResults),
    [searchResults]
  )

  return (
    <aside className="bg-surface border-r border-border flex flex-col overflow-hidden">
      {/* Search input */}
      <div className="p-3 border-b border-border">
        <div className="relative flex items-center">
          <Search size={13} className="absolute left-3 text-text3 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Fuzzy search presets…"
            className="
              w-full pl-8 pr-12 py-2 rounded-lg text-[13px]
              bg-surface2 border border-border text-text
              placeholder:text-text3
              focus:outline-none focus:border-accent
              transition-colors duration-200
              font-body
            "
          />
          {query && (
            <div className="absolute right-3 flex items-center gap-1">
              <Zap size={9} className="text-accent2" />
              <span className="text-[9px] font-mono text-accent2 font-bold">FUZZY</span>
            </div>
          )}
        </div>

        {/* Result count when searching */}
        {query && (
          <p className="text-[11px] font-mono text-text3 mt-1.5 px-0.5">
            {searchResults.length} result{searchResults.length !== 1 ? 's' : ''} for "
            <span className="text-accent">{query}</span>"
          </p>
        )}
      </div>

      {/* Preset list */}
      <div className="flex-1 overflow-y-auto p-2">
        {Object.entries(grouped).map(([category, presets]) => (
          <div key={category}>
            <CategoryHeader label={category} count={presets.length} />
            {presets.map(preset => (
              <PresetItem
                key={preset.id}
                preset={preset}
                isActive={selectedId === preset.id}
                isCachedPreset={isCached(preset.id)}
                query={query}
                onClick={onSelect}
              />
            ))}
          </div>
        ))}

        {/* Empty state */}
        {searchResults.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 gap-3 text-text3">
            <Search size={28} className="opacity-30" />
            <p className="text-xs text-center">
              No presets match<br />
              <span className="font-mono text-text2">"{query}"</span>
            </p>
          </div>
        )}
      </div>

      {/* Footer: cache legend */}
      <div className="px-3 py-2 border-t border-border flex items-center gap-3">
        <div className="flex items-center gap-1.5 text-[10px] font-mono text-text3">
          <div className="w-1.5 h-1.5 rounded-full bg-accent3" />
          cached
        </div>
        <div className="flex items-center gap-1.5 text-[10px] font-mono text-text3">
          <Zap size={9} className="text-accent2" />
          fuzzy match
        </div>
        <div className="ml-auto text-[10px] font-mono text-text3">
          {PRESET_CATALOG.length} presets
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
