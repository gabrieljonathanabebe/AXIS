import { DndContext } from '@dnd-kit/core'
import { useMemo, useState } from 'react'

import { useAskCevyn } from '@/legacy/ai/useAskCevyn'
import { createStyleColorPresets } from '@/legacy/dashboardStyle/styleColorPresets'
import DataPanel from '@/legacy/datasets/DataPanel'
import { useDatasets } from '@/legacy/datasets/useDatasets'
import { resolveObjectFormatElement } from '@/legacy/objects/objectFormatElement'
import ObjectFormatPanel from '@/legacy/objects/ObjectFormatPanel'
import { findObject } from '@/legacy/objects/objectList'
import { getObjectDefinition } from '@/legacy/objects/objectRegistry'
import { SharedColorPresets } from '@/legacy/shared/ui/controls/colorPresets'
import BuildPanel from '@/legacy/workspace/BuildPanel'
import CanvasPanel from '@/legacy/workspace/CanvasPanel'
import DashboardFormatPanel from '@/legacy/workspace/DashboardFormatPanel'
import DragPreviewOverlay from '@/legacy/workspace/DragPreviewOverlay'
import { useChartWorkspace } from '@/legacy/workspace/useChartWorkspace'
import NavigationRail from './NavigationRail'
import TopBar from './TopBar'
import { useWorkspaceCommands } from './useWorkspaceCommands'
import { useWorkspaceLayout } from './useWorkspaceLayout'

import type { ObjectFormatElement } from '@/legacy/objects/objectRegistry'

function App() {
  const {
    activeDatasetSummary,
    dataset: uploadedDataset,
    datasetError,
    datasetId,
    datasetName,
    isLoading,
    profile,
    semanticRoleOverrides,
    setSemanticRole,
    uploadFile,
  } = useDatasets()

  const {
    activeDrag,
    addObject,
    canRedo,
    canUndo,
    canvasActions,
    charts,
    dashboard,
    dataset,
    dispatch,
    duplicateObject,
    handleDragEnd,
    handleDragStart,
    objects,
    redo,
    removeObject,
    renameDashboard,
    runActions,
    selectedObjectId,
    selection,
    sensors,
    style,
    undo,
  } = useChartWorkspace({ dataset: uploadedDataset })

  const stylePresets = useMemo(() => {
    return createStyleColorPresets(style)
  }, [style])
  // The format panel follows the selection and shows the element chosen
  // last, if the selected object has it, else "Chart" or "Card".
  const [chosenFormatElement, setChosenFormatElement] =
    useState<ObjectFormatElement>('container')
  const selectedObject = findObject(objects, selectedObjectId)
  const formatElement = selectedObject
    ? resolveObjectFormatElement(
        selectedObject,
        chosenFormatElement,
        dataset.fields,
      )
    : null

  const { askCevyn, askCevynState } = useAskCevyn({
    charts,
    dataset,
    datasetId,
    runActions,
  })

  const {
    activeWorkspace,
    isBuildPanelCollapsed,
    isFormatPanelCollapsed,
    setActiveWorkspace,
    setIsFormatPanelCollapsed,
    toggleBuildPanel,
    toggleFormatPanel,
  } = useWorkspaceLayout()

  const focusTarget =
    selectedObject && formatElement
      ? { element: formatElement, objectId: selectedObject.id }
      : null

  /**
   * Shows an element in the format panel; it stays in focus on its object
   * until another element is chosen, e.g. after a click on an axis.
   * @param element Element to show.
   */
  function chooseFormatElement(element: ObjectFormatElement): void {
    setChosenFormatElement(element)
  }

  /**
   * Shows the selected object as a whole in the format panel and expands
   * the panel, e.g. after Enter on the object.
   */
  function openObjectFormat(): void {
    chooseFormatElement('container')
    setIsFormatPanelCollapsed(false)
  }

  const commands = useWorkspaceCommands({
    canRedo,
    canUndo,
    isFormatPanelCollapsed,
    selectedObjectId,
    selectedObjectLabel: selectedObject
      ? getObjectDefinition(selectedObject.kind).label
      : 'object',
    onDuplicateObject: duplicateObject,
    onFormatObject: openObjectFormat,
    onRedo: redo,
    onRemoveObject: removeObject,
    onToggleBuildPanel: toggleBuildPanel,
    onToggleFormatPanel: toggleFormatPanel,
    onUndo: undo,
  })

  return (
    <SharedColorPresets value={stylePresets}>
      <DndContext
        sensors={sensors}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="app-shell">
          <TopBar />
          <div className="app-body">
            <NavigationRail
              activeWorkspace={activeWorkspace}
              onWorkspaceChange={setActiveWorkspace}
            />
            <main
              className={`workspace visualize-workspace glass glass-thin ${isBuildPanelCollapsed ? 'is-build-panel-collapsed' : ''}`}
              hidden={activeWorkspace !== 'visualize'}
            >
              <BuildPanel
                activeDatasetSummary={activeDatasetSummary}
                dataset={dataset}
                datasetName={datasetName}
                dispatch={dispatch}
                isCollapsed={isBuildPanelCollapsed}
                datasetError={datasetError}
                isLoading={isLoading}
                onAddObject={addObject}
                onToggleCollapse={toggleBuildPanel}
                object={selectedObject}
                onUploadFile={async (file) => {
                  await uploadFile(file)
                }}
                profile={profile}
                semanticRoleOverrides={semanticRoleOverrides}
                style={style}
              />
              <CanvasPanel
                actions={canvasActions}
                askCevynState={askCevynState}
                commands={commands}
                dashboard={dashboard}
                dataset={dataset}
                datasetId={datasetId}
                dispatch={dispatch}
                draggedField={
                  activeDrag?.kind === 'field' ? activeDrag.field : null
                }
                formatTarget={focusTarget}
                objects={objects}
                selectedObjectId={selectedObjectId}
                selection={selection}
                style={style}
                onAskCevyn={askCevyn}
                onFormatElement={({ element }) => chooseFormatElement(element)}
                onRenameDashboard={renameDashboard}
              />
              {selectedObject && formatElement ? (
                <ObjectFormatPanel
                  dispatch={dispatch}
                  element={formatElement}
                  fields={dataset.fields}
                  isCollapsed={isFormatPanelCollapsed}
                  object={selectedObject}
                  style={style}
                  onElementChange={chooseFormatElement}
                  onToggleCollapse={toggleFormatPanel}
                />
              ) : (
                <DashboardFormatPanel
                  actions={canvasActions}
                  dashboard={dashboard}
                  isCollapsed={isFormatPanelCollapsed}
                  onToggleCollapse={toggleFormatPanel}
                />
              )}
            </main>
            <main className="workspace" hidden={activeWorkspace !== 'data'}>
              <DataPanel
                dataset={dataset}
                datasetId={datasetId}
                datasetName={datasetName}
                error={datasetError}
                isLoading={isLoading}
                profile={profile}
                semanticRoleOverrides={semanticRoleOverrides}
                onSemanticRoleChange={setSemanticRole}
              />
            </main>
          </div>
        </div>
        <DragPreviewOverlay activeDrag={activeDrag} />
      </DndContext>
    </SharedColorPresets>
  )
}

export default App
