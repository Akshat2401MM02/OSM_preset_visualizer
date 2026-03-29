/**
 * InheritanceTree.jsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Renders the inheritance chain as a visual breadcrumb "tree":
 *
 *   OSM Root  ›  amenity  ›  restaurant  ›  pizza
 *
 * Each node is colour-coded:
 *   - Root:    indigo/accent2
 *   - Parents: amber/warn
 *   - Current: cyan/accent (the active preset)
 *
 * Also shows a brief summary of the inheritance depth and what is inherited.
 */

import React from 'react'
import { GitBranch, ChevronRight } from 'lucide-react'

/** A single node in the breadcrumb chain */
const CrumbNode = ({ label, variant, fullId }) => {
  const styles = {
    root:    'bg-accent2/15 text-accent2 border-accent2/25',
    parent:  'bg-warn/12 text-warn border-warn/20',
    current: 'bg-accent/15 text-accent border-accent/30',
  }

  return (
    <div
      className={`px-3 py-1.5 rounded-lg text-[11px] font-mono font-semibold border transition-all ${styles[variant]}`}
      title={fullId}
    >
      {label}
    </div>
  )
}

/**
 * InheritanceTree component
 *
 * @param {object}   props
 * @param {string[]} props.chain        - Ordered array of IDs from root to current
 * @param {object}   props.parentData   - Parent preset data (for inherited field count)
 * @param {object}   props.presetData   - Current preset data
 */
const InheritanceTree = ({ chain, parentData, presetData }) => {
  if (!chain || chain.length <= 1) return null

  const directTagCount    = Object.keys(presetData?.tags   || {}).length
  const inheritedTagCount = Object.keys(parentData?.tags   || {}).length
  const directFieldCount  = (presetData?.fields || []).length
  const inheritedFieldCount = (parentData?.fields || []).length

  return (
    <div className="bg-surface border border-border rounded-xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-3 bg-surface2 border-b border-border">
        <GitBranch size={13} className="text-text2" />
        <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-text2">
          Inheritance Chain
        </span>
        <span className="ml-auto text-[10px] font-mono text-text3 bg-surface3 px-2 py-0.5 rounded">
          depth {chain.length}
        </span>
      </div>

      {/* Breadcrumb trail */}
      <div className="px-4 py-3 flex items-center gap-1.5 flex-wrap">
        {/* Root node */}
        <CrumbNode label="OSM Root" variant="root" fullId="root" />
        <ChevronRight size={13} className="text-text3" />

        {chain.map((nodeId, i) => {
          const isLast  = i === chain.length - 1
          const variant = isLast ? 'current' : 'parent'
          const label   = nodeId.split('/').pop()

          return (
            <React.Fragment key={nodeId}>
              <CrumbNode label={label} variant={variant} fullId={nodeId} />
              {!isLast && <ChevronRight size={13} className="text-text3" />}
            </React.Fragment>
          )
        })}
      </div>

      {/* Stats row */}
      <div className="px-4 pb-3 flex items-center gap-4 flex-wrap">
        <div className="text-[10px] font-mono text-text3">
          Inheriting from:{' '}
          <span className="text-warn">
            {chain.length > 1 ? chain[chain.length - 2] : 'root'}
          </span>
        </div>
        {parentData && (
          <>
            <div className="flex items-center gap-1.5 text-[10px] font-mono">
              <span className="px-1.5 py-0.5 rounded bg-accent/15 text-accent border border-accent/25 text-[9px] font-bold">DIRECT</span>
              <span className="text-text3">{directTagCount} tags · {directFieldCount} fields</span>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] font-mono">
              <span className="px-1.5 py-0.5 rounded bg-warn/12 text-warn border border-warn/20 text-[9px] font-bold">INHERITED</span>
              <span className="text-text3">{inheritedTagCount} tags · {inheritedFieldCount} fields</span>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default InheritanceTree
