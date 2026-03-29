/**
 * FieldsPanel.jsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Displays the merged form fields for the selected preset.
 *
 * Fields represent the input controls a mapper sees in the iD editor
 * when tagging a feature (e.g. Name, Cuisine, Phone, Opening Hours).
 *
 * Each field shows:
 *   - Icon indicating DIRECT (cyan) or INHERITED (amber)
 *   - Human-readable field label (derived from field ID)
 *   - Raw field ID (e.g. "opening_hours/restaurant")
 *   - A loading indicator while the parent is being fetched
 */

import React from 'react'
import { FormInput, Link, Loader, AlertCircle } from 'lucide-react'

/**
 * Convert a raw field ID into a human-readable label.
 * e.g. "opening_hours/restaurant" → "Opening Hours"
 *      "internet_access/wi-fi"    → "Internet Access"
 */
const toLabel = (fieldId) => {
  const base = fieldId.split('/').pop()           // take last segment
  return base
    .replace(/[-_]/g, ' ')                        // underscores/dashes → spaces
    .replace(/\b\w/g, c => c.toUpperCase())       // Title Case
}

/**
 * Single field row
 */
const FieldRow = ({ fieldId, source }) => {
  const isDirect = source === 'direct'

  return (
    <div
      className={`
        flex items-center gap-3 px-4 py-2.5
        border-b border-border last:border-0
        transition-colors hover:bg-surface2
        ${isDirect ? '' : 'opacity-70'}
      `}
    >
      {/* Icon */}
      <div
        className={`
          w-7 h-7 rounded-md flex items-center justify-center shrink-0 border
          ${isDirect
            ? 'bg-accent/10 border-accent/20'
            : 'bg-warn/10 border-warn/20'
          }
        `}
      >
        {isDirect
          ? <FormInput size={13} className="text-accent" />
          : <Link size={13} className="text-warn" />
        }
      </div>

      {/* Labels */}
      <div className="flex-1 min-w-0">
        <div className={`text-[13px] font-semibold truncate ${isDirect ? 'text-text' : 'text-warn'}`}>
          {toLabel(fieldId)}
        </div>
        <div className="font-mono text-[10px] text-text3 truncate mt-0.5">
          {fieldId}
        </div>
      </div>

      {/* Source label */}
      <div className={`text-[10px] font-mono shrink-0 px-2 py-1 rounded bg-surface2 ${isDirect ? 'text-accent' : 'text-warn'}`}>
        {source}
      </div>
    </div>
  )
}

/**
 * FieldsPanel component
 *
 * @param {object}  props
 * @param {Array}   props.mergedFields  - Array of { fieldId, source }
 * @param {string}  props.parentStatus  - 'idle'|'fetching'|'live'|'cached'|'error'
 * @param {string}  props.parentId      - The parent preset ID (for the loading message)
 */
const FieldsPanel = ({ mergedFields, parentStatus, parentId }) => {
  const directCount    = mergedFields.filter(f => f.source === 'direct').length
  const inheritedCount = mergedFields.filter(f => f.source === 'inherited').length

  return (
    <div className="bg-surface border border-border rounded-xl overflow-hidden flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-3 bg-surface2 border-b border-border">
        <FormInput size={13} className="text-text2" />
        <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-text2">
          Form Fields
        </span>
        <span className="ml-auto text-[10px] font-mono text-text3 bg-surface3 px-2 py-0.5 rounded">
          {mergedFields.length} total
        </span>
      </div>

      {/* Parent fetch in-progress indicator */}
      {parentStatus === 'fetching' && parentId && (
        <div className="flex items-center gap-2 px-4 py-2.5 bg-warn/5 border-b border-warn/15 text-[11px] font-mono text-warn">
          <Loader size={11} className="animate-spin-slow" />
          Resolving inherited fields from <span className="font-bold">{parentId}</span>…
        </div>
      )}

      {/* Parent fetch error */}
      {parentStatus === 'error' && (
        <div className="flex items-center gap-2 px-4 py-2 bg-danger/5 border-b border-danger/15 text-[11px] font-mono text-danger">
          <AlertCircle size={11} />
          Could not load parent — inherited fields unavailable.
        </div>
      )}

      {/* Fields list */}
      {mergedFields.length > 0 ? (
        <>
          <div className="flex-1 overflow-y-auto">
            {mergedFields.map(({ fieldId, source }) => (
              <FieldRow key={fieldId} fieldId={fieldId} source={source} />
            ))}
          </div>

          {/* Legend */}
          <div className="flex items-center gap-4 px-4 py-2 border-t border-border bg-surface2/50">
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-text3">
              <FormInput size={9} className="text-accent" />
              {directCount} direct
            </div>
            {inheritedCount > 0 && (
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-text3">
                <Link size={9} className="text-warn" />
                {inheritedCount} inherited
              </div>
            )}
          </div>
        </>
      ) : parentStatus === 'fetching' ? (
        /* Loading skeleton rows */
        <div className="flex flex-col gap-0">
          {[0, 1, 2].map(i => (
            <div key={i} className="flex items-center gap-3 px-4 py-3 border-b border-border last:border-0">
              <div className="w-7 h-7 rounded-md bg-surface2 relative overflow-hidden shrink-0">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer" />
              </div>
              <div className="flex-1 flex flex-col gap-1.5">
                <div className="h-3 w-24 rounded bg-surface2 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer" />
                </div>
                <div className="h-2 w-36 rounded bg-surface2 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Empty */
        <div className="flex flex-col items-center justify-center py-10 gap-2 text-text3">
          <FormInput size={22} className="opacity-30" />
          <p className="text-xs">No fields defined in this preset.</p>
        </div>
      )}
    </div>
  )
}

export default FieldsPanel
