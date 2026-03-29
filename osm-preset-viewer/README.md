# OSM Tagging Preset Schema Viewer
### GSoC 2026 — OpenStreetMap — Proof of Concept

A React-based visual catalog for OSM tagging presets fetching live data from `id-tagging-schema`.

## Quick Start

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # production build
```

## Project Structure

```
osm-preset-viewer/
├── index.html
├── vite.config.js          # Vite + GitHub Raw proxy
├── tailwind.config.js
├── postcss.config.js
├── package.json
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx             # Root layout, conditional rendering
    ├── styles/
    │   └── index.css       # Tailwind + global CSS + JSON highlight
    ├── data/
    │   └── presetCatalog.js      # 37 curated presets with icons/colors
    ├── services/
    │   ├── presetService.js      # ★ GitHub fetch + Map cache + Inheritance Engine
    │   └── fuzzySearch.js        # ★ Fuzzy search (no deps) + highlight segments
    ├── hooks/
    │   └── usePreset.js          # ★ Custom hook: full fetch lifecycle + derived state
    └── components/
        ├── Topbar.jsx            # Logo + StatusPill + CachePill + DevMode toggle
        ├── Sidebar.jsx           # Fuzzy-searchable preset list
        ├── PresetHeader.jsx      # Icon, name, GitHub URL, geometry badges
        ├── InheritanceTree.jsx   # Root › amenity › restaurant › pizza breadcrumb
        ├── TagsPanel.jsx         # Tags table: DIRECT / INHERITED badges
        ├── FieldsPanel.jsx       # Fields list with source labels
        ├── DevModePanel.jsx      # Raw JSON side-by-side (syntax highlighted)
        ├── FetchProofBar.jsx     # Live URL proof bar
        ├── SkeletonLoader.jsx    # Shimmer skeleton during fetch
        ├── EmptyState.jsx        # Onboarding screen
        └── ErrorPanel.jsx        # Error + CORS troubleshooting tip
```

## Core Features

### Live Data — GitHub Raw URL
```
https://raw.githubusercontent.com/openstreetmap/id-tagging-schema/main/data/presets/{id}.json
```

### Map-based Caching (presetService.js)
```js
const presetCache = new Map()
// Cache hit → instant. Cache miss → fetch & store.
```

### Inheritance Engine (presetService.js)
```js
// amenity/restaurant/pizza → parent: amenity/restaurant
resolveParentId(presetId, presetData)
resolveInheritanceChain(presetId) // ['amenity', 'amenity/restaurant', 'amenity/restaurant/pizza']
```

### Fuzzy Search (fuzzySearch.js)
- No external deps. Scores: exact=1.0, prefix=0.95, substring=0.85, subsequence=scored
- Searches both `id` and `name`. Match chars highlighted in sidebar.

### Network Status: idle → fetching → live/cached → error

### Developer Mode: raw JSON panels, syntax-highlighted, GitHub Dark theme

## Extending
Add presets in `src/data/presetCatalog.js`:
```js
{ id: 'amenity/cinema', name: 'Cinema', icon: '🎬', color: '#dc2626', bg: '#450a0a' }
```
