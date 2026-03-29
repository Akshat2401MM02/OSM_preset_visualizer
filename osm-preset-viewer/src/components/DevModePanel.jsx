/**
 * DevModePanel.jsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Developer Mode panel that shows the raw JSON response side-by-side:
 *   - Left panel:  Current preset JSON (direct)
 *   - Right panel: Parent preset JSON (inherited) — shown if parent exists
 *
 * JSON is syntax-highlighted with custom CSS classes defined in index.css.
 * Mimics a terminal / VS Code aesthetic with macOS-style traffic light dots.
 */

import React from 'react'
import { Terminal } from 'lucide-react'
import { buildGithubUrl } from '../services/presetService.js'

/**
 * Syntax-highlight a JSON object into safe HTML.
 * Uses regex to add span classes that are styled in index.css.
 *
 * @param {object} data
 * @returns {string} HTML string
 */
const toHighlightedHtml = (data) => {
  return JSON.stringify(data, null, 2)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    // Keys
    .replace(/"([^"]+)":/g, '<span class="json-key">"$1"</span>:')
    // String values
    .replace(/: "([^"]*)"/g, ': <span class="json-string">"$1"</span>')
    // Number values
    .replace(/: (-?\d+\.?\d*)/g, ': <span class="json-number">$1</span>')
    // Boolean values
    .replace(/: (true|false)/g, ': <span class="json-boolean">$1</span>')
    // Null values
    .replace(/: (null)/g, ': <span class="json-null">$1</span>')
}

/** Traffic light dots header */
const PanelHeader = ({ filename, variant }) => (
  <div className="flex items-center gap-2 px-4 py-2.5 bg-[#161b22] border-b border-[#30363d]">
    <div className="flex gap-1.5">
      <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
      <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
      <div className="w-3 h-3 rounded-full bg-[#28c840]" />
    </div>
    <span
      className="ml-2 font-mono text-[11px]"
      style={{ color: variant === 'parent' ? '#f59e0b' : '#8b949e' }}
    >
      {filename}
    </span>
    {variant === 'parent' && (
      <span className="ml-auto text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-warn/15 text-warn border border-warn/20">
        INHERITED
      </span>
    )}
    {variant === 'direct' && (
      <span className="ml-auto text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-accent/15 text-accent border border-accent/25">
        DIRECT
      </span>
    )}
  </div>
)

/**
 * DevModePanel component
 *
 * @param {object}      props
 * @param {string}      props.selectedId  - The active preset ID
 * @param {object|null} props.presetData  - Parsed JSON for the active preset
 * @param {object|null} props.parentData  - Parsed JSON for the parent preset (with .id)
 */
const DevModePanel = ({ selectedId, presetData, parentData }) => {
  if (!presetData) return null

  const githubUrl = buildGithubUrl(selectedId)

  return (
    <div className="flex flex-col gap-4 animate-slide-up">
      {/* Dev Mode banner */}
      <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-accent2/10 border border-accent2/25 text-[12px] font-mono text-accent2">
        <Terminal size={12} />
        Developer Mode — Raw JSON from GitHub Raw URL
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto text-accent underline underline-offset-2 hover:text-accent/80 transition-colors"
        >
          Open URL ↗
        </a>
      </div>

      <div className={`grid gap-4 ${parentData ? 'grid-cols-2' : 'grid-cols-1'}`}>
        {/* Direct / current preset JSON */}
        <div className="rounded-xl overflow-hidden border border-[#30363d] bg-[#0d1117]">
          <PanelHeader
            filename={`${selectedId}.json`}
            variant="direct"
          />
          <div
            className="json-view overflow-x-auto overflow-y-auto max-h-80 p-4 whitespace-pre"
            dangerouslySetInnerHTML={{ __html: toHighlightedHtml(presetData) }}
          />
        </div>

        {/* Parent preset JSON (if inherited) */}
        {parentData && (
          <div className="rounded-xl overflow-hidden border border-[#30363d] bg-[#0d1117]">
            <PanelHeader
              filename={`${parentData.id}.json`}
              variant="parent"
            />
            <div
              className="json-view overflow-x-auto overflow-y-auto max-h-80 p-4 whitespace-pre"
              dangerouslySetInnerHTML={{ __html: toHighlightedHtml(parentData) }}
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default DevModePanel
