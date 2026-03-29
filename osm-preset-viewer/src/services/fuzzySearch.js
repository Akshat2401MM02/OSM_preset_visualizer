/**
 * fuzzySearch.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Lightweight fuzzy search implementation (no external dependencies).
 * Uses a subsequence-matching algorithm inspired by Fuse.js logic.
 *
 * Features:
 *   - Case-insensitive matching
 *   - Scores consecutive matches higher (bonus for runs)
 *   - Exact substring match gets score of 1.0
 *   - Returns 0 if no fuzzy match found
 */

/**
 * Compute a fuzzy match score between a pattern and a string.
 *
 * @param {string} pattern - The search query (e.g. "Cfe")
 * @param {string} str     - The string to search in (e.g. "cafe")
 * @returns {number} Score between 0 and 1. 0 = no match.
 */
export const fuzzyScore = (pattern, str) => {
  if (!pattern || !str) return 0

  const p = pattern.toLowerCase().trim()
  const s = str.toLowerCase()

  if (p === s)         return 1.0    // Exact match
  if (s.startsWith(p)) return 0.95   // Prefix match (very strong)
  if (s.includes(p))   return 0.85   // Substring match (strong)

  // Subsequence fuzzy match with consecutive-run bonus
  let pi = 0       // pattern index
  let score = 0
  let streak = 0   // consecutive matching chars bonus

  for (let si = 0; si < s.length && pi < p.length; si++) {
    if (s[si] === p[pi]) {
      streak++
      // Consecutive chars score higher (simulate Fuse.js threshold behaviour)
      score += 1 + Math.log1p(streak) * 0.3
      pi++
    } else {
      streak = 0
    }
  }

  // If pattern wasn't fully consumed, no match
  if (pi < p.length) return 0

  // Normalise: longer strings penalised slightly
  const normalised = score / (p.length + s.length * 0.1)
  return Math.min(normalised, 0.79) // Cap below substring match score
}

/**
 * Filter and rank a list of presets using fuzzy search.
 * Searches both the preset `id` and `name` fields.
 *
 * @param {string} query   - The search query string
 * @param {Array}  presets - Array of preset objects with { id, name, ... }
 * @returns {Array} Filtered and sorted array with added `matchScore` field
 */
export const fuzzySearchPresets = (query, presets) => {
  if (!query?.trim()) {
    // No query: return all presets with perfect score
    return presets.map(p => ({ ...p, matchScore: 1, matchedOn: null }))
  }

  const results = presets
    .map(preset => {
      const idScore   = fuzzyScore(query, preset.id)
      const nameScore = fuzzyScore(query, preset.name)
      const best      = Math.max(idScore, nameScore)
      return {
        ...preset,
        matchScore: best,
        matchedOn:  nameScore >= idScore ? 'name' : 'id',
      }
    })
    .filter(p => p.matchScore > 0)
    .sort((a, b) => b.matchScore - a.matchScore)

  return results
}

/**
 * Highlight matching characters in a string given a query.
 * Returns an array of { text: string, highlight: boolean } segments.
 *
 * Useful for rendering bold/highlighted match characters in the UI.
 *
 * @param {string} query
 * @param {string} str
 * @returns {{ text: string, highlight: boolean }[]}
 */
export const getHighlightSegments = (query, str) => {
  if (!query?.trim()) return [{ text: str, highlight: false }]

  const p = query.toLowerCase().trim()
  const s = str.toLowerCase()
  const segments = []
  let pi = 0
  let lastEnd = 0

  for (let si = 0; si < str.length && pi < p.length; si++) {
    if (s[si] === p[pi]) {
      if (si > lastEnd) {
        segments.push({ text: str.slice(lastEnd, si), highlight: false })
      }
      segments.push({ text: str[si], highlight: true })
      lastEnd = si + 1
      pi++
    }
  }

  // Remaining non-matching tail
  if (lastEnd < str.length) {
    segments.push({ text: str.slice(lastEnd), highlight: false })
  }

  return segments
}
