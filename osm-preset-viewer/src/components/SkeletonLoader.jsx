/**
 * SkeletonLoader.jsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Animated skeleton placeholder shown while a preset is being fetched.
 * Uses shimmer animation defined in index.css.
 */

import React from 'react'

/** A single shimmer block */
const Bone = ({ className = '' }) => (
  <div className={`rounded-lg bg-surface2 relative overflow-hidden ${className}`}>
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.04] to-transparent animate-shimmer" />
  </div>
)

/**
 * SkeletonLoader — Full detail card skeleton
 */
const SkeletonLoader = () => (
  <div className="flex flex-col gap-5 animate-fade-in">
    {/* Header skeleton */}
    <div className="bg-surface border border-border rounded-xl p-5 flex items-center gap-4">
      <Bone className="w-[52px] h-[52px] shrink-0 rounded-xl" />
      <div className="flex-1 flex flex-col gap-2">
        <Bone className="h-7 w-2/5" />
        <Bone className="h-3.5 w-3/5" />
        <div className="flex gap-2 mt-1">
          <Bone className="h-5 w-14 rounded-full" />
          <Bone className="h-5 w-14 rounded-full" />
        </div>
      </div>
    </div>

    {/* Breadcrumb skeleton */}
    <div className="bg-surface border border-border rounded-xl p-4 flex items-center gap-3">
      <Bone className="h-7 w-20 rounded-lg" />
      <Bone className="h-3 w-4 rounded" />
      <Bone className="h-7 w-24 rounded-lg" />
      <Bone className="h-3 w-4 rounded" />
      <Bone className="h-7 w-28 rounded-lg" />
    </div>

    {/* Two-column panels skeleton */}
    <div className="grid grid-cols-2 gap-4">
      {[0, 1].map(col => (
        <div key={col} className="bg-surface border border-border rounded-xl overflow-hidden">
          {/* Panel header */}
          <div className="px-4 py-3 bg-surface2 border-b border-border">
            <Bone className="h-3 w-20" />
          </div>
          {/* Rows */}
          <div className="flex flex-col">
            {[0, 1, 2, 3].map(row => (
              <div key={row} className="flex items-center gap-3 px-4 py-3 border-b border-border last:border-0">
                <Bone className="w-7 h-7 rounded-md shrink-0" />
                <div className="flex-1 flex flex-col gap-1.5">
                  <Bone className="h-3 w-20" />
                  <Bone className="h-2.5 w-32" />
                </div>
                <Bone className="h-4 w-14 rounded" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
)

export default SkeletonLoader
