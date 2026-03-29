/**
 * presetService.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Core data service for fetching OSM tagging presets from the id-tagging-schema
 * GitHub repository. Implements a Map-based in-memory cache so that each preset
 * is only fetched once per session.
 *
 * Live GitHub Raw URL pattern:
 *   https://raw.githubusercontent.com/openstreetmap/id-tagging-schema/main/data/presets/{presetId}.json
 */

const GITHUB_BASE_URL =
  'https://raw.githubusercontent.com/openstreetmap/id-tagging-schema/main/data/presets'

/**
 * In-memory cache: Map<presetId: string, presetData: object>
 * This Map persists for the lifetime of the page session.
 * In a full application, this would be stored in a React context or Zustand store.
 */
const presetCache = new Map()

/**
 * Build the GitHub Raw URL for a given preset ID.
 * @param {string} presetId - e.g. "amenity/cafe"
 * @returns {string} - Full raw GitHub URL
 */
export const buildGithubUrl = (presetId) =>
  `${GITHUB_BASE_URL}/${presetId}.json`

/**
 * Check if a preset is already in the cache.
 * @param {string} presetId
 * @returns {boolean}
 */
export const isCached = (presetId) => presetCache.has(presetId)

/**
 * Get the current size of the cache (number of cached presets).
 * @returns {number}
 */
export const getCacheSize = () => presetCache.size

/**
 * Get all cached preset IDs.
 * @returns {string[]}
 */
export const getCachedIds = () => Array.from(presetCache.keys())

/**
 * Clear the entire cache (useful for testing or refresh).
 */
export const clearCache = () => presetCache.clear()

/**
 * Fetch a preset by ID. Returns from cache if already fetched.
 *
 * @param {string} presetId - e.g. "amenity/cafe" or "amenity/restaurant/pizza"
 * @returns {Promise<{ data: object, fromCache: boolean, url: string }>}
 * @throws {Error} if the fetch fails (non-200 status or network error)
 */
export const fetchPreset = async (presetId) => {
  const url = buildGithubUrl(presetId)

  // ── Cache hit: return immediately ──────────────────────────────────────
  if (presetCache.has(presetId)) {
    return {
      data:      presetCache.get(presetId),
      fromCache: true,
      url,
    }
  }

  // ── Cache miss: fetch from GitHub Raw URL ──────────────────────────────
  const response = await fetch(url)

  if (!response.ok) {
    throw new Error(
      `Failed to fetch preset "${presetId}" — HTTP ${response.status} (${response.statusText})\nURL: ${url}`
    )
  }

  const data = await response.json()

  // Store in cache before returning
  presetCache.set(presetId, data)

  return {
    data,
    fromCache: false,
    url,
  }
}

/**
 * INHERITANCE ENGINE
 * ─────────────────────────────────────────────────────────────────────────────
 * Resolves the parent preset ID for a given preset.
 *
 * Strategy:
 *   1. Check for explicit `parent` field in the preset JSON.
 *   2. Fall back to path convention: "amenity/restaurant/pizza" → "amenity/restaurant"
 *   3. If the preset is only 1 or 2 segments deep (e.g. "amenity/cafe"), no parent.
 *
 * @param {string} presetId - The child preset ID
 * @param {object} presetData - The parsed JSON data for the child preset
 * @returns {string|null} - Parent preset ID, or null if no parent
 */
export const resolveParentId = (presetId, presetData) => {
  // Explicit parent field takes precedence
  if (presetData?.extends) return presetData.extends
  if (presetData?.parent)  return presetData.parent

  // Path-based implicit inheritance: only for 3+ segment paths
  const parts = presetId.split('/')
  if (parts.length >= 3) {
    return parts.slice(0, -1).join('/')
  }

  return null
}

/**
 * Compute the full inheritance chain for a preset ID as an ordered array.
 * e.g. "amenity/restaurant/pizza" → ["amenity", "amenity/restaurant", "amenity/restaurant/pizza"]
 *
 * @param {string} presetId
 * @returns {string[]}
 */
export const resolveInheritanceChain = (presetId) => {
  const parts = presetId.split('/')
  return parts.map((_, i) => parts.slice(0, i + 1).join('/'))
}

/**
 * Merge tags from parent and child presets.
 * Child (direct) tags override parent (inherited) tags.
 *
 * @param {object} directTags   - Tags from the child preset
 * @param {object} inheritedTags - Tags from the parent preset
 * @returns {{ key: string, value: string, source: 'direct'|'inherited' }[]}
 */
export const mergeTags = (directTags = {}, inheritedTags = {}) => {
  const result = []

  // Direct tags first
  for (const [key, value] of Object.entries(directTags)) {
    result.push({ key, value: String(value), source: 'direct' })
  }

  // Inherited tags — skip any keys already present in direct
  for (const [key, value] of Object.entries(inheritedTags)) {
    if (!directTags[key]) {
      result.push({ key, value: String(value), source: 'inherited' })
    }
  }

  return result
}

/**
 * Merge fields from parent and child presets.
 * Child (direct) fields are shown first; inherited fields are deduplicated.
 *
 * @param {string[]} directFields   - Fields array from the child preset
 * @param {string[]} inheritedFields - Fields array from the parent preset
 * @returns {{ fieldId: string, source: 'direct'|'inherited' }[]}
 */
export const mergeFields = (directFields = [], inheritedFields = []) => {
  const directSet = new Set(directFields)
  const result = []

  for (const f of directFields) {
    result.push({ fieldId: f, source: 'direct' })
  }

  for (const f of inheritedFields) {
    if (!directSet.has(f)) {
      result.push({ fieldId: f, source: 'inherited' })
    }
  }

  return result
}
