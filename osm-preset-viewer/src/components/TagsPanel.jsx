/**
 * TagsPanel.jsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Displays the merged OSM tags for the selected preset in a clean table.
 *
 * Each tag row shows:
 *   - Tag key (e.g. "amenity")
 *   - Tag value (e.g. "cafe")
 *   - Source badge: DIRECT (cyan) or INHERITED (amber)
 *
 * Tags from the mergeFields() service function are already deduplicated
 * and annotated with their source.
 */

import React from 'react'
import { Tag, Info } from 'lucide-react'

/** Source badge for a tag row */
const SourceBadge = ({ source }) => {
  if (source === 'direct') {
    return (
      <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-accent/15 text-accent border border-accent/25">
        DIRECT
      </span>
    )
  }
  return (
    <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-warn/12 text-warn border border-warn/20">
      INHERITED
    </span>
  )
}

/** A single tag row in the table */
const TagRow = ({ tagKey, value, source }) => (
  <tr className={`border-b border-border last:border-0 transition-colors hover:bg-surface2 ${source === 'inherited' ? 'opacity-75' : ''}`}>
    <td className="px-4 py-2.5 font-mono text-[12px] text-accent font-semibold">
      {tagKey}
    </td>
    <td className="px-4 py-2.5 font-mono text-[12px] text-text2">
      = {value}
    </td>
    <td className="px-4 py-2.5 text-right pr-4">
      <SourceBadge source={source} />
    </td>
  </tr>
)

/**
 * TagsPanel component
 *
 * @param {object} props
 * @param {Array}  props.mergedTags - Array of { key, value, source } from mergeService
 */
const TagsPanel = ({ mergedTags }) => {
  const directCount   = mergedTags.filter(t => t.source === 'direct').length
  const inheritedCount = mergedTags.filter(t => t.source === 'inherited').length

  return (
    <div className="bg-surface border border-border rounded-xl overflow-hidden flex flex-col">
      {/* Panel header */}
      <div className="flex items-center gap-2 px-4 py-3 bg-surface2 border-b border-border">
        <Tag size={13} className="text-text2" />
        <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-text2">
          OSM Tags
        </span>
        <span className="ml-auto text-[10px] font-mono text-text3 bg-surface3 px-2 py-0.5 rounded">
          {mergedTags.length} total
        </span>
      </div>

      {/* Table */}
      {mergedTags.length > 0 ? (
        <>
          <table className="w-full">
            <tbody>
              {mergedTags.map(({ key, value, source }) => (
                <TagRow key={key} tagKey={key} value={value} source={source} />
              ))}
            </tbody>
          </table>

          {/* Legend */}
          <div className="flex items-center gap-4 px-4 py-2 border-t border-border bg-surface2/50">
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-text3">
              <span className="px-1.5 py-0.5 rounded bg-accent/15 text-accent border border-accent/25 text-[9px] font-bold">DIRECT</span>
              {directCount} tag{directCount !== 1 ? 's' : ''}
            </div>
            {inheritedCount > 0 && (
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-text3">
                <span className="px-1.5 py-0.5 rounded bg-warn/12 text-warn border border-warn/20 text-[9px] font-bold">INHERITED</span>
                {inheritedCount} tag{inheritedCount !== 1 ? 's' : ''}
              </div>
            )}
          </div>
        </>
      ) : (
        /* Empty state */
        <div className="flex flex-col items-center justify-center py-10 gap-2 text-text3">
          <Info size={22} className="opacity-30" />
          <p className="text-xs">No tags defined in this preset.</p>
        </div>
      )}
    </div>
  )
}

export default TagsPanel
