import {
  createChartInstance,
  createDefaultChartSpec,
} from '@/legacy/charts/createChartInstance'
import { resolveStyle } from '@/legacy/dashboardStyle/resolveStyle'
import { createDefaultTitle } from '@/legacy/objects/object'
import { findObject } from '@/legacy/objects/objectList'
import { objectDefinitions } from '@/legacy/objects/objectRegistry'
import { toTitleText } from '@/legacy/shared/title'
import { findFreePlace } from '@/legacy/workspace/chartLayout'
import { workspaceReducer } from '@/legacy/workspace/workspaceReducer'
import { validateCevynAction } from './validateCevynAction'

import type { Dataset } from '@/legacy/datasets/types'
import type { WorkspaceAction, WorkspaceState } from '@/legacy/workspace/types'
import type { CevynAction, CevynActionError, CevynActionResult } from './types'

// ===== HELPERS ===============================================================
/** Adds a chart with defaults, overridden by the values of the action. */
function createChart(
  action: Extract<CevynAction, { type: 'chart/create' }>,
  state: WorkspaceState,
): WorkspaceAction {
  const chart = createChartInstance({
    place: findFreePlace(state.objects, objectDefinitions.chart.defaultSize),
    style: resolveStyle(state.dashboard.style),
    type: action.chartType,
  })
  const { data } = chart.spec
  return {
    type: 'object/add',
    object: {
      ...chart,
      spec: {
        ...chart.spec,
        data: {
          ...data,
          aggregation: action.aggregation ?? data.aggregation,
          encoding: { ...data.encoding, ...action.encoding },
        },
      },
    },
  }
}

/**
 * Sets and shows the title of a chart, a part of its container; the
 * validation has made sure the chart exists.
 */
function setChartTitle(
  action: Extract<CevynAction, { type: 'chart/setTitle' }>,
  state: WorkspaceState,
): WorkspaceAction {
  const title =
    findObject(state.objects, action.chartId)?.container.title ??
    createDefaultTitle(resolveStyle(state.dashboard.style))
  return {
    type: 'object/updateContainer',
    objectId: action.chartId,
    patch: {
      title: { ...title, text: toTitleText(action.title), visible: true },
    },
  }
}

/** Turns one Cevyn action into the workspace action it stands for. */
function translateCevynAction(
  action: CevynAction,
  state: WorkspaceState,
): WorkspaceAction {
  switch (action.type) {
    case 'chart/create':
      return createChart(action, state)
    case 'chart/remove':
      return { type: 'object/remove', objectId: action.chartId }
    case 'chart/setTitle':
      return setChartTitle(action, state)
    case 'chart/setType':
      return {
        type: 'chart/setType',
        objectId: action.chartId,
        chartType: action.chartType,
        defaultSpec: createDefaultChartSpec(
          action.chartType,
          resolveStyle(state.dashboard.style),
        ),
      }
    case 'chart/updateAggregation':
      return {
        type: 'chart/updateData',
        objectId: action.chartId,
        patch: { aggregation: action.aggregation },
      }
    case 'chart/updateEncoding':
      return {
        type: 'chart/updateEncoding',
        objectId: action.chartId,
        patch: action.encoding,
      }
  }
}

// ===== FUNCTION ==============================================================
export function translateCevynActions(
  actions: CevynAction[],
  state: WorkspaceState,
  dataset: Dataset,
): CevynActionResult {
  const errors: CevynActionError[] = []
  const workspaceActions: WorkspaceAction[] = []
  let draft = state

  actions.forEach((action, index) => {
    const messages = validateCevynAction(action, draft, dataset)
    if (messages.length > 0) {
      errors.push(...messages.map((message) => ({ index, message })))
      return
    }
    const workspaceAction = translateCevynAction(action, draft)
    workspaceActions.push(workspaceAction)
    draft = workspaceReducer(draft, workspaceAction)
  })

  return errors.length > 0
    ? { ok: false, errors }
    : { ok: true, workspaceActions }
}
