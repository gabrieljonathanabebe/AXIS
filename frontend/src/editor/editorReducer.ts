import { DEFAULT_DASHBOARD } from '@/dashboard/dashboard'
import { dashboardReducer } from '@/dashboard/dashboardReducer'
import { mergePatch } from '@/shared/mergePatch'
import { findNeighborVisualId } from '@/visuals/place'
import { findVisual } from '@/visuals/visual'

import type { Dashboard } from '@/dashboard/dashboard'
import type { DashboardAction } from '@/dashboard/dashboardReducer'
import type { DataSelection } from '@/queries/selection/dataSelection'

// ===== TYPES =================================================================
/**
 * What the editor holds: the document, which is saved, and the session on
 * top of it, the visual being edited and the data clicked in a visual.
 */
export type EditorState = {
  activeVisualId: string | null
  dashboard: Dashboard
  selection: DataSelection | null
}

/** Every change in the editor: to the document or to the session. */
export type EditorAction =
  | DashboardAction
  | { type: 'activeVisual/set'; id: string | null }
  | { type: 'selection/set'; selection: DataSelection | null }

// ===== CONSTANTS =============================================================
/** Editor with a new dashboard. */
export const initialEditorState: EditorState = {
  activeVisualId: null,
  dashboard: DEFAULT_DASHBOARD,
  selection: null,
}

// ===== REDUCER ===============================================================
/**
 * Applies one change and keeps the session in line with the document: an
 * added visual becomes active, a removed one hands over to its neighbor
 * and takes its data selection with it. Without an effect, e.g. for an
 * unknown visual, the same state comes back.
 * @param state State before the change.
 * @param action The change.
 * @returns The changed state, or the same one.
 */
export function editorReducer(
  state: EditorState,
  action: EditorAction,
): EditorState {
  const { activeVisualId, dashboard, selection } = state
  switch (action.type) {
    case 'activeVisual/set': {
      const visual = findVisual(dashboard.visuals, action.id)
      return action.id === null || visual
        ? mergePatch(state, { activeVisualId: action.id })
        : state
    }
    case 'selection/set': {
      const sourceId = action.selection?.sourceVisualId ?? null
      return sourceId === null || findVisual(dashboard.visuals, sourceId)
        ? mergePatch(state, { selection: action.selection })
        : state
    }
    case 'visual/add':
      return {
        ...state,
        activeVisualId: action.visual.id,
        dashboard: dashboardReducer(dashboard, action),
      }
    case 'visual/remove':
      return mergePatch(state, {
        activeVisualId:
          activeVisualId === action.id
            ? findNeighborVisualId(dashboard.visuals, action.id)
            : activeVisualId,
        dashboard: dashboardReducer(dashboard, action),
        selection: selection?.sourceVisualId === action.id ? null : selection,
      })
    case 'dashboard/update':
    case 'visual/update':
      return mergePatch(state, {
        dashboard: dashboardReducer(dashboard, action),
      })
  }
}
