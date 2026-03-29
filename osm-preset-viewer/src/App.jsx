/**
 * App.jsx — Root application component.
 * Wires usePreset hook to all child components.
 * Layout: Topbar (full width) | Sidebar | Main detail view
 */
import React, { useState } from 'react'
import Topbar          from './components/Topbar.jsx'
import Sidebar         from './components/Sidebar.jsx'
import PresetHeader    from './components/PresetHeader.jsx'
import InheritanceTree from './components/InheritanceTree.jsx'
import TagsPanel       from './components/TagsPanel.jsx'
import FieldsPanel     from './components/FieldsPanel.jsx'
import DevModePanel    from './components/DevModePanel.jsx'
import FetchProofBar   from './components/FetchProofBar.jsx'
import SkeletonLoader  from './components/SkeletonLoader.jsx'
import EmptyState      from './components/EmptyState.jsx'
import ErrorPanel      from './components/ErrorPanel.jsx'
import { usePreset }       from './hooks/usePreset.js'
import { getCatalogEntry } from './data/presetCatalog.js'

const DetailView = ({ selectedId, presetData, parentData, status, parentStatus, inheritanceChain, mergedTags, mergedFields, fetchedUrl, devMode }) => {
  const catalogEntry = getCatalogEntry(selectedId)
  return (
    <div className="flex flex-col gap-5 animate-fade-in">
      <PresetHeader presetData={presetData} catalogEntry={catalogEntry} selectedId={selectedId} parentData={parentData} />
      {inheritanceChain.length > 1 && (
        <InheritanceTree chain={inheritanceChain} parentData={parentData} presetData={presetData} />
      )}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <TagsPanel mergedTags={mergedTags} />
        <FieldsPanel mergedFields={mergedFields} parentStatus={parentStatus} parentId={parentData?.id || null} />
      </div>
      {devMode && (
        <DevModePanel selectedId={selectedId} presetData={presetData} parentData={parentData} />
      )}
      <FetchProofBar url={fetchedUrl} status={status} />
    </div>
  )
}

const App = () => {
  const [devMode, setDevMode] = useState(false)
  const { selectedId, presetData, parentData, status, parentStatus, error, fetchedUrl, inheritanceChain, mergedTags, mergedFields, cacheSize, selectPreset } = usePreset()

  return (
    <div className="grid grid-cols-[280px_1fr] grid-rows-[52px_1fr] h-screen overflow-hidden">
      <Topbar status={status} cacheSize={cacheSize} devMode={devMode} onDevModeToggle={setDevMode} />
      <Sidebar selectedId={selectedId} onSelect={selectPreset} cacheSize={cacheSize} />
      <main className="overflow-y-auto p-6 bg-bg">
        {!selectedId && <EmptyState />}
        {selectedId && !presetData && !error && <SkeletonLoader />}
        {selectedId && error && <ErrorPanel error={error} presetId={selectedId} />}
        {selectedId && presetData && !error && (
          <DetailView selectedId={selectedId} presetData={presetData} parentData={parentData} status={status} parentStatus={parentStatus} inheritanceChain={inheritanceChain} mergedTags={mergedTags} mergedFields={mergedFields} fetchedUrl={fetchedUrl} devMode={devMode} />
        )}
      </main>
    </div>
  )
}

export default App
