/**
 * PresetDetailCard.jsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Main detail view for a selected preset. Orchestrates all sub-panels:
 *   1. Header (icon, name, geometry badges, GitHub URL)
 *   2. InheritanceTree (breadcrumb chain)
 *   3. TagsPanel + FieldsPanel (side by side grid)
 *   4. DevModePanel (raw JSON, shown only in dev mode)
 *   5. GitHub URL proof bar (always visible)
 */

import React from 'react'
import { ExternalLink, Globe } from 'lucide-react'
import { getCatalogEntry } from '../data/presetCatalog.js'
import { buildGithubUrl } from '../services/presetService.js'
import InheritanceTree from './InheritanceTree.jsx'
import TagsPanel from './TagsPanel.jsx'
import FieldsPanel from './FieldsPanel.jsx'
import DevModePanel from './DevModePanel.jsx'

/**
 * Geometry badge pill
 */
const GeometryBadge = ({ type }) => (
  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-accent2/15 text-accent2 border border-accent2/25">
    {type}
  </span>
)

/**
 * PresetDetailCard
 *
 * @param {object}  props
 * @param {string}  props.selectedId       - Active preset ID
 * @param {object}  props.presetData       - Parsed preset JSON
 * @param {object}  props.parentData       - Parsed parent JSON (may be null)
 * @param {string}  props.status           - Network status
 * @param {string}  props.parentStatus     - Parent network status
 * @param {string[]} props.inheritanceChain - Ordered ancestor IDs
 * @param {Array}   props.mergedTags       - Merged tag array from service
 * @param {Array}   props.mergedFields     - Merged field array from service
 * @param {boolean} props.devMode          - Whether to show JSON panels
 */
const PresetDetailCard = ({
  selectedId,
  presetData,
  parentData,
  status,
  parentStatus,
  inheritanceChain,
  mergedTags,
  mergedFields,
  devMode,
}) => {
  const catalogEntry = getCatalogEntry(selectedId)
  const githubUrl    = buildGithubUrl(selectedId)
  const parentId     = parentData?.id ?? null

  return (
    <div className="flex flex-col gap-5 animate-slide-up">

      {/* ── 1. Header ───────────────────────────────────────────────────── */}
      <div className="bg-surface border border-border rounded-xl p-5 flex items-start gap-4">
        {/* Preset icon */}
        <div
          className="w-[52px] h-[52px] rounded-xl flex items-center justify-center text-2xl shrink-0 border"
          style={{
            background:   catalogEntry?.bg    || 'var(--surface2)',
            borderColor: (catalogEntry?.color || '#2a3a52') + '44',
          }}
        >
          {catalogEntry?.icon || '📌'}
        </div>

        {/* Name + meta */}
        <div className="flex-1 min-w-0">
          <h1 className="font-display font-extrabold text-2xl tracking-tight leading-none">
            {presetData.name || catalogEntry?.name || selectedId}
          </h1>

          <div className="font-mono text-[11px] text-text3 mt-1.5 truncate">
            id: {selectedId}
          </div>

          {/* Geometry + flags */}
          <div className="flex flex-wrap gap-1.5 mt-2">
            {(presetData.geometry || []).map(g => (
              <GeometryBadge key={g} type={g} />
            ))}
            {presetData.searchable !== false && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-accent3/10 text-accent3 border border-accent3/20">
                searchable
              </span>
            )}
            {parentId && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-warn/10 text-warn border border-warn/20">
                inherits: {parentId}
              </span>
            )}
          </div>
        </div>

        {/* Status pill (top-right) */}
        <div className="shrink-0 text-right">
          <div className="text-[10px] font-mono text-text3 mb-1">source</div>
          <div
            className={`text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg border ${
              status === 'cached'
                ? 'bg-accent3/10 text-accent3 border-accent3/20'
                : 'bg-accent/10 text-accent border-accent/20'
            }`}
          >
            {status === 'cached' ? '● CACHE HIT' : '↓ GITHUB LIVE'}
          </div>
        </div>
      </div>

      {/* ── 2. Inheritance Tree ─────────────────────────────────────────── */}
      {inheritanceChain.length > 1 && (
        <InheritanceTree
          chain={inheritanceChain}
          parentData={parentData}
          presetData={presetData}
        />
      )}

      {/* ── 3. Tags + Fields grid ────────────────────────────────────────── */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <TagsPanel mergedTags={mergedTags} />
        <FieldsPanel
          mergedFields={mergedFields}
          parentStatus={parentStatus}
          parentId={parentId}
        />
      </div>

      {/* ── 4. Dev Mode JSON panels ─────────────────────────────────────── */}
      {devMode && (
        <DevModePanel
          selectedId={selectedId}
          presetData={presetData}
          parentData={parentData}
        />
      )}

      {/* ── 5. GitHub URL proof bar ─────────────────────────────────────── */}
      <div className="flex items-center gap-3 px-4 py-3 bg-surface border border-border rounded-xl">
        <Globe size={14} className="text-text3 shrink-0" />
        <div className="flex-1 min-w-0">
          <div className="text-[9px] font-mono uppercase tracking-widest text-text3 mb-0.5">
            Live GitHub Raw URL
          </div>
          <div className="font-mono text-[11px] text-accent truncate">
            {githubUrl}
          </div>
        </div>
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-[11px] font-mono text-text2 hover:text-accent transition-colors shrink-0 px-2.5 py-1.5 rounded-lg border border-border hover:border-accent/30 bg-surface2"
        >
          <ExternalLink size={11} />
          Open
        </a>
      </div>

    </div>
  )
}

export default PresetDetailCard
