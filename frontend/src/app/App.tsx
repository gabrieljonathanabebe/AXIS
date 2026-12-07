import { DndContext } from '@dnd-kit/core'
import { useMemo, useState } from 'react'

import { useAskCevyn } from '@/ai/useAskCevyn'
import CardFormatPanel from '@/cards/CardFormatPanel'
import { isCardFormatElement } from '@/cards/isCardFormatElement'
import ChartFormatPanel from '@/charts/format/ChartFormatPanel'
import { isChartFormatElement } from '@/charts/getFormatElements'
import { createStyleColorPresets } from '@/dashboardStyle/styleColorPresets'
import DataPanel from '@/datasets/DataPanel'
import { useDatasets } from '@/datasets/useDatasets'
import { getPanelElement } from '@/objects/formatPanelElement'
import { getObjectDefinition } from '@/objects/objectRegistry'
import { resolveFormatElement } from '@/objects/resolveFormatElement'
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
  const selectedCard = selectedObject?.kind === 'card' ? selectedObject : null
  const cardActions = selectedCard
    ? getObjectDefinition('card').createActions(
        selectedCard.id,
        dispatch,
        style,
      )
    : null
  const formatElement = selectedObject
    ? resolveFormatElement(selectedObject, chosenFormatElement, dataset.fields)
    : null
  // Small elements open their parent, e.g. a data label the marks, where
  // they are a group of their own.
  const panelElement = formatElement ? getPanelElement(formatElement) : null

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
              {selectedChart &&
              chartActions &&
              isChartFormatElement(panelElement) ? (
                <ChartFormatPanel
                  actions={chartActions}
                  chart={selectedChart}
                  element={panelElement}
                  fields={dataset.fields}
                  isCollapsed={isFormatPanelCollapsed}
                  revealedGroup={formatElement}
                  style={style}
                  onElementChange={chooseFormatElement}
                  onToggleCollapse={toggleFormatPanel}
                />
              ) : null}
              {selectedCard &&
              cardActions &&
              isCardFormatElement(panelElement) ? (
                <CardFormatPanel
                  actions={canvasActions}
                  card={selectedCard}
                  cardActions={cardActions}
                  element={panelElement}
                  fields={dataset.fields}
                  isCollapsed={isFormatPanelCollapsed}
                  revealedGroup={formatElement}
                  onElementChange={chooseFormatElement}
                  onToggleCollapse={toggleFormatPanel}
                />
              ) : null}
              {selectedObject ? null : (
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
