import { describe, expect, it } from 'vitest'

import { createChartInstance } from '@/legacy/charts/createChartInstance'
import { resolveStyle } from '@/legacy/dashboardStyle/resolveStyle'
import { GRAPHITE } from '@/legacy/dashboardStyle/styleRecipes'
import {
  initialWorkspaceHistory,
  workspaceHistoryReducer,
} from './workspaceHistory'
import { initialWorkspaceState } from './workspaceReducer'

import type { WorkspaceAction, WorkspaceHistoryState } from './types'

// ===== HELPERS ===============================================================
/** History of a workspace with one bar chart and no undo steps yet. */
function createHistory(): WorkspaceHistoryState {
  const chart = createChartInstance({
    id: 'chart',
    place: { layout: { height: 8, width: 12 }, position: { x: 0, y: 0 } },
    style: resolveStyle(GRAPHITE),
    type: 'bar',
  })
  return {
    ...initialWorkspaceHistory,
    present: { ...initialWorkspaceState, objects: [chart] },
  }
}

/**
 * Applies actions 100 ms apart, well inside the window in which quick
 * edits can count as one undo step.
 * @param actions Actions in the order the user makes them.
 * @returns The history after all actions.
 */
function applyQuickly(actions: WorkspaceAction[]): WorkspaceHistoryState {
  return actions.reduce((history, action, index) => {
    return workspaceHistoryReducer(history, {
      type: 'history/apply',
      action,
      timestamp: 1000 + index * 100,
    })
  }, createHistory())
}

// ===== TESTS =================================================================
describe('workspaceHistory, current grouping of quick edits', () => {
  it('groups quick aggregation changes into one undo step', () => {
    const history = applyQuickly([
      {
        type: 'chart/updateData',
        objectId: 'chart',
        patch: { aggregation: 'mean' },
      },
      {
        type: 'chart/updateData',
        objectId: 'chart',
        patch: { aggregation: 'max' },
      },
    ])
    expect(history.past).toHaveLength(1)
  })

  it('keeps each quick sort change as its own undo step', () => {
    const history = applyQuickly([
      {
        type: 'chart/updateData',
        objectId: 'chart',
        patch: { sort: { by: 'category', direction: 'asc' } },
      },
      {
        type: 'chart/updateData',
        objectId: 'chart',
        patch: { sort: { by: 'category', direction: 'desc' } },
      },
    ])
    expect(history.past).toHaveLength(2)
  })

  it('keeps each quick time grain change as its own undo step', () => {
    const history = applyQuickly([
      {
        type: 'chart/updateData',
        objectId: 'chart',
        patch: { timeGrain: 'month' },
      },
      {
        type: 'chart/updateData',
        objectId: 'chart',
        patch: { timeGrain: 'year' },
      },
    ])
    expect(history.past).toHaveLength(2)
  })

  it('keeps each quick change of aggregation and sort as its own step', () => {
    const history = applyQuickly([
      {
        type: 'chart/updateData',
        objectId: 'chart',
        patch: {
          aggregation: 'mean',
          sort: { by: 'category', direction: 'asc' },
        },
      },
      {
        type: 'chart/updateData',
        objectId: 'chart',
        patch: {
          aggregation: 'max',
          sort: { by: 'category', direction: 'desc' },
        },
      },
    ])
    expect(history.past).toHaveLength(2)
  })
})

describe('workspaceHistory, actions without an effect', () => {
  it('adds no undo step for a change to an unknown object', () => {
    const history = applyQuickly([
      {
        type: 'object/updateContainer',
        objectId: 'removed',
        patch: { layout: { height: 4, padding: 0, width: 4 } },
      },
      { type: 'object/remove', objectId: 'removed' },
    ])
    expect(history.past).toHaveLength(0)
  })
})
