/**
 * usePreset.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Custom React hook that manages the entire lifecycle of fetching a preset:
 *   1. Fetching the selected preset from GitHub (or cache)
 *   2. Resolving and fetching the parent preset (inheritance engine)
 *   3. Exposing loading / error / status states to the UI
 *
 * Network status values:
 *   'idle'     — Nothing selected yet
 *   'fetching' — Fetch in progress (live GitHub request)
 *   'live'     — Just fetched from GitHub successfully
 *   'cached'   — Returned from in-memory cache (instant)
 *   'error'    — Fetch failed
 */

import { useState, useCallback, useRef } from 'react'
import {
  fetchPreset,
  resolveParentId,
  resolveInheritanceChain,
  mergeTags,
  mergeFields,
  getCacheSize,
  isCached,
} from '../services/presetService.js'

/**
 * @typedef {Object} PresetState
 * @property {string|null}   selectedId        - Currently selected preset ID
 * @property {object|null}   presetData        - Parsed JSON for the selected preset
 * @property {object|null}   parentData        - Parsed JSON for the parent preset (+ id field)
 * @property {string}        status            - Network status for the main preset
 * @property {string}        parentStatus      - Network status for the parent preset
 * @property {string|null}   error             - Error message if fetch failed
 * @property {string|null}   fetchedUrl        - The GitHub URL that was (or would be) used
 * @property {string[]}      inheritanceChain  - Ordered array of ancestor IDs → current
 * @property {Array}         mergedTags        - Merged tags with source labels
 * @property {Array}         mergedFields      - Merged fields with source labels
 * @property {number}        cacheSize         - Number of presets in cache
 * @property {Function}      selectPreset      - Call with a presetId to load it
 */

export const usePreset = () => {
  const [selectedId,       setSelectedId]       = useState(null)
  const [presetData,       setPresetData]       = useState(null)
  const [parentData,       setParentData]       = useState(null)
  const [status,           setStatus]           = useState('idle')
  const [parentStatus,     setParentStatus]     = useState('idle')
  const [error,            setError]            = useState(null)
  const [fetchedUrl,       setFetchedUrl]       = useState(null)
  const [cacheSize,        setCacheSize]        = useState(0)

  // Track the last requested preset to avoid stale state from race conditions
  const latestRequestRef = useRef(null)

  /**
   * Load a preset by ID. Handles:
   *   - Instant cache hits
   *   - Live GitHub fetches with status transitions
   *   - Automatic parent resolution + fetch
   *   - Race condition protection
   */
  const selectPreset = useCallback(async (presetId) => {
    // Prevent duplicate loads
    if (presetId === latestRequestRef.current) return

    latestRequestRef.current = presetId
    setSelectedId(presetId)
    setPresetData(null)
    setParentData(null)
    setError(null)
    setParentStatus('idle')

    // Set status immediately to show cache or fetching indicator
    setStatus(isCached(presetId) ? 'cached' : 'fetching')

    try {
      // ── Step 1: Fetch main preset ────────────────────────────────────────
      const { data, fromCache, url } = await fetchPreset(presetId)

      // Guard: if another preset was selected while we were fetching, discard
      if (latestRequestRef.current !== presetId) return

      setPresetData(data)
      setFetchedUrl(url)
      setStatus(fromCache ? 'cached' : 'live')
      setCacheSize(getCacheSize())

      // ── Step 2: Resolve parent ────────────────────────────────────────────
      const parentId = resolveParentId(presetId, data)

      if (!parentId) {
        setParentStatus('idle')
        return
      }

      setParentStatus(isCached(parentId) ? 'cached' : 'fetching')

      const {
        data: pData,
        fromCache: pFromCache,
      } = await fetchPreset(parentId)

      // Guard: stale request
      if (latestRequestRef.current !== presetId) return

      setParentData({ id: parentId, ...pData })
      setParentStatus(pFromCache ? 'cached' : 'live')
      setCacheSize(getCacheSize())

    } catch (err) {
      if (latestRequestRef.current !== presetId) return
      setError(err.message)
      setStatus('error')
    }
  }, [])

  // ── Derived state (computed on each render) ──────────────────────────────

  const inheritanceChain = selectedId
    ? resolveInheritanceChain(selectedId)
    : []

  const mergedTags = mergeTags(
    presetData?.tags   || {},
    parentData?.tags   || {}
  )

  const mergedFields = mergeFields(
    presetData?.fields || [],
    parentData?.fields || []
  )

  return {
    selectedId,
    presetData,
    parentData,
    status,
    parentStatus,
    error,
    fetchedUrl,
    inheritanceChain,
    mergedTags,
    mergedFields,
    cacheSize,
    selectPreset,
  }
}
