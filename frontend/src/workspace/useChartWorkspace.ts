import { useEffect, useMemo, useReducer } from 'react'

import { parseCevynActions } from '@/actions/parseCevynActions'
import { translateCevynActions } from '@/actions/translateCevynActions'
import { createApplyStyleActions } from '@/dashboardStyle/applyDashboardStyle'
import { resolveStyle } from '@/dashboardStyle/resolveStyle'
import { STYLE_RECIPES } from '@/dashboardStyle/styleRecipes'
import { createObject } from '@/objects/createObject'
import { findChart } from '@/objects/findChart'
import { useWorkspaceDnd } from './useWorkspaceDnd'
import {
  initialWorkspaceHistory,
  workspaceHistoryReducer,
} from './workspaceHistory'

import type { CevynActionResult } from '@/actions/types'
import type { CardAppearanceSpec, CardDataSpec } from '@/cards/types'
import type { ChartAppearanceSpec } from '@/charts/types'
import type { StyleRecipe } from '@/dashboardStyle/types'
import type { Dataset } from '@/datasets/types'
import type { ObjectContainer } from '@/objects/objectBase'
import type { ObjectTemplate } from '@/objects/types'
import type { DataSelection } from '@/queries/selection/types'
import type { Title } from '@/shared/title'
import type {
  CanvasActions,
  DashboardLayout,
  DashboardSpec,
  WorkspaceAction,
} from './types'

type UseChartWorkspaceParams = {
  dataset?: Dataset | null
}

// ===== CONSTANTS =============================================================
const EMPTY_DATASET: Dataset = { fields: [] }

// ===== FUNCTION ==============================================================
/** Holds the workspace with its undo history and offers its changes. */
export function useChartWorkspace({
  dataset: externalDataset,
}: UseChartWorkspaceParams = {}) {
  const dataset = externalDataset ?? EMPTY_DATASET

  const [history, dispatchHistory] = useReducer(
    workspaceHistoryReducer,
    initialWorkspaceHistory,
  )
  const { dashboard, objects, selectedObjectId, selection } = history.present
  const style = useMemo(() => {
    return resolveStyle(dashboard.style)
  }, [dashboard.style])
  const canRedo = history.future.length > 0
  const canUndo = history.past.length > 0
  const charts = objects.filter((object) => object.kind === 'chart')
  const selectedChart = findChart(objects, selectedObjectId)
  const dnd = useWorkspaceDnd(dispatch)

  function dispatch(action: WorkspaceAction): void {
    dispatchHistory({ type: 'history/apply', action, timestamp: Date.now() })
  }

  function undo(): void {
    dispatchHistory({ type: 'history/undo' })
  }

  function redo(): void {
    dispatchHistory({ type: 'history/redo' })
  }

  function runActions(input: unknown): CevynActionResult {
    const parsed = parseCevynActions(input)
    if (!parsed.ok) {
      return parsed
    }
    const result = translateCevynActions(
      parsed.actions,
      history.present,
      dataset,
    )
    if (result.ok) {
      dispatchHistory({
        type: 'history/applyBatch',
        actions: result.workspaceActions,
        timestamp: Date.now(),
      })
    }
    return result
  }

  /**
   * Applies a style to the whole dashboard: canvas, containers and the
   * colors of every object, as one undo step.
   * @param recipe Recipe of the style.
   */
  function applyStyle(recipe: StyleRecipe): void {
    dispatchHistory({
      type: 'history/applyBatch',
      actions: createApplyStyleActions(history.present, recipe),
      timestamp: Date.now(),
    })
  }

  // Dev only: `cevyn.run(...)` and `cevyn.applyStyle(cevyn.styles.Bloom)`.
  useEffect(() => {
    if (import.meta.env.DEV) {
      const styles = Object.fromEntries(
        STYLE_RECIPES.map((recipe) => [recipe.name, recipe]),
      )
      Object.assign(window, { cevyn: { applyStyle, run: runActions, styles } })
    }
  })

  /** Adds the object of a picker option in the first free spot. */
  function addObject(template: ObjectTemplate): void {
    dispatch({
      type: 'object/add',
      object: createObject(template, objects, style),
    })
  }

  /** Copies an object; the copy gets a new ID and is selected. */
  function duplicateObject(objectId: string): void {
    dispatch({
      type: 'object/duplicate',
      objectId,
      newObjectId: crypto.randomUUID(),
    })
  }

  /** Removes an object from the canvas. */
  function removeObject(objectId: string): void {
    dispatch({ type: 'object/remove', objectId })
  }

  /** Selects an object, or the dashboard with null. */
  function selectObject(objectId: string | null): void {
    dispatch({ type: 'object/select', objectId })
  }

  function selectData(selection: DataSelection): void {
    dispatch({ type: 'selection/set', selection })
  }

  function clearSelection(): void {
    dispatch({ type: 'selection/clear' })
  }

  /** Changes one formatting entry of a card, e.g. its title. */
  function updateCardAppearance<TKey extends keyof CardAppearanceSpec>(
    cardId: string,
    key: TKey,
    value: CardAppearanceSpec[TKey],
  ): void {
    dispatch({
      type: 'card/updateAppearance',
      cardId,
      patch: { [key]: value },
    })
  }

  /** Changes what a card aggregates, e.g. its aggregation. */
  function updateCardData(cardId: string, patch: Partial<CardDataSpec>): void {
    dispatch({ type: 'card/updateData', cardId, patch })
  }

  function updateChartAppearance<TKey extends keyof ChartAppearanceSpec>(
    chartId: string,
    key: TKey,
    value: ChartAppearanceSpec[TKey],
  ): void {
    dispatch({
      type: 'chart/updateAppearance',
      chartId,
      patch: { [key]: value },
    })
  }

  /**
   * Changes the container of an object: position and size, e.g. after a
   * drag, padding or its surface.
   */
  function updateObjectContainer(
    objectId: string,
    patch: Partial<ObjectContainer>,
  ): void {
    dispatch({ type: 'object/updateContainer', objectId, patch })
  }

  /** Changes the title of an object, e.g. its text or its alignment. */
  function updateObjectTitle(objectId: string, patch: Partial<Title>): void {
    dispatch({ type: 'object/updateTitle', objectId, patch })
  }

  /** Changes settings of the whole dashboard, e.g. the chart animation. */
  function updateDashboard(
    patch: Partial<Pick<DashboardSpec, 'animation' | 'canvas' | 'name'>>,
  ): void {
    dispatch({ type: 'dashboard/update', patch })
  }

  /** Changes the layout of the dashboard, e.g. the gap between objects. */
  function updateDashboardLayout(patch: Partial<DashboardLayout>): void {
    dispatch({ type: 'dashboard/updateLayout', patch })
  }

  function renameDashboard(name: string): void {
    dispatch({ type: 'dashboard/update', patch: { name } })
  }

  const canvasActions: CanvasActions = {
    applyStyle,
    clearSelection,
    selectData,
    selectObject,
    updateCardAppearance,
    updateCardData,
    updateChartAppearance,
    updateDashboard,
    updateDashboardLayout,
    updateObjectContainer,
    updateObjectTitle,
  }

  return {
    ...dnd,
    addObject,
    canRedo,
    canUndo,
    canvasActions,
    charts,
    dashboard,
    dataset,
    dispatch,
    duplicateObject,
    objects,
    redo,
    removeObject,
    renameDashboard,
    runActions,
    selectedChart,
    selectedObjectId,
    selection,
    style,
    undo,
  }
}
