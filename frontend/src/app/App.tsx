import { DndContext } from '@dnd-kit/core'
import { useMemo, useState } from 'react'

import { useAskCevyn } from '@/ai/useAskCevyn'
import { createStyleColorPresets } from '@/dashboardStyle/styleColorPresets'
import DataPanel from '@/datasets/DataPanel'
import { useDatasets } from '@/datasets/useDatasets'
import { resolveObjectFormatElement } from '@/objects/objectFormatElement'
import ObjectFormatPanel from '@/objects/ObjectFormatPanel'
import { getObjectDefinition } from '@/objects/objectRegistry'
import { SharedColorPresets } from '@/shared/ui/controls/colorPresets'
import BuildPanel from '@/workspace/BuildPanel'
import CanvasPanel from '@/workspace/CanvasPanel'
import DashboardFormatPanel from '@/workspace/DashboardFormatPanel'
import DragPreviewOverlay from '@/workspace/DragPreviewOverlay'
import { useChartWorkspace } from '@/workspace/useChartWorkspace'
import NavigationRail from './NavigationRail'
import TopBar from './TopBar'
import { useWorkspaceCommands } from './useWorkspaceCommands'
import { useWorkspaceLayout } from './useWorkspaceLayout'

import type { ObjectFormatElement } from '@/objects/objectRegistry'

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
    selectedChart,
    selectedObjectId,
    selection,
    sensors,
    style,
    undo,
  } = useChartWorkspace({ dataset: uploadedDataset })

  const chartActions = selectedChart
    ? getObjectDefinition('chart').createActions(
        selectedChart.id,
        dispatch,
        style,
      )
    : null
  const stylePresets = useMemo(() => {
    return createStyleColorPresets(style)
  }, [style])
  // The format panel follows the selection and shows the element chosen
  // last, if the selected object has it, else "Chart" or "Card".
  const [chosenFormatElement, setChosenFormatElement] =
    useState<ObjectFormatElement>('container')
  const selectedObject = objects.find(({ id }) => id === selectedObjectId)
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
                chart={selectedChart}
                chartActions={chartActions}
                dataset={dataset}
                datasetName={datasetName}
                isCollapsed={isBuildPanelCollapsed}
                datasetError={datasetError}
                isLoading={isLoading}
                onAddObject={addObject}
                onToggleCollapse={toggleBuildPanel}
                onUploadFile={async (file) => {
                  await uploadFile(file)
                }}
                profile={profile}
                semanticRoleOverrides={semanticRoleOverrides}
              />
              <CanvasPanel
                actions={canvasActions}
                askCevynState={askCevynState}
                commands={commands}
                dashboard={dashboard}
                dataset={dataset}
                datasetId={datasetId}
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
