/**
 * FetchProofBar.jsx
 * ─────────────────────────────────────────────────────────────────────────────
 * A subtle bar at the bottom of the detail view that proves the live
 * GitHub Raw URL connection to GSoC mentors. Shows:
 *   - The exact URL fetched
 *   - Whether it came from cache or live GitHub
 *   - A direct link to open the URL in a new tab
 */

import React from 'react'
import { Link2, CheckCircle2, Download } from 'lucide-react'

/**
 * FetchProofBar component
 *
 * @param {object}  props
 * @param {string}  props.url        - The GitHub Raw URL
 * @param {string}  props.status     - 'live' | 'cached'
 */
const FetchProofBar = ({ url, status }) => {
  if (!url) return null

  const isCached = status === 'cached'

  return (
    <div className="flex items-center gap-3 px-4 py-3 bg-surface border border-border rounded-xl animate-slide-up">
      <Link2 size={13} className="text-text3 shrink-0" />

      <div className="flex-1 min-w-0">
        <div className="text-[9px] font-mono font-semibold uppercase tracking-widest text-text3 mb-0.5">
          Live GitHub Raw URL
        </div>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[11px] text-accent hover:text-accent/80 transition-colors truncate block"
        >
          {url}
        </a>
      </div>

      {/* Status chip */}
      <div
        className={`
          flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[10px] font-mono font-bold shrink-0
          ${isCached
            ? 'bg-accent3/10 text-accent3 border-accent3/25'
            : 'bg-accent/10  text-accent  border-accent/25'
          }
        `}
      >
        {isCached
          ? <CheckCircle2 size={11} />
          : <Download size={11} />
        }
        {isCached ? 'IN CACHE' : 'FETCHED LIVE'}
      </div>
    </div>
  )
}

export default FetchProofBar
