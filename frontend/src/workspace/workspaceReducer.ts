import { resolveStyle } from '@/dashboardStyle/resolveStyle'
import { GRAPHITE } from '@/dashboardStyle/styleRecipes'
import { reduceObjectBase } from '@/objects/object'
import { reduceObjectContent } from '@/objects/objectRegistry'
import { findFreePlace, findNeighborObjectId } from './chartLayout'

import type { ObjectInstance } from '@/objects/objectRegistry'
import type { WorkspaceAction, WorkspaceState } from './types'

// ===== TYPES =================================================================
type ObjectUpdater = (object: ObjectInstance) => ObjectInstance

// ===== CONSTANTS =============================================================
export const initialWorkspaceState: WorkspaceState = {
  dashboard: {
    canvas: resolveStyle(GRAPHITE).canvas,
    layout: {
      gap: 8,
    },
    name: 'Untitled dashboard',
    style: GRAPHITE,
  },
  objects: [],
  selectedObjectId: null,
  selection: null,
}

// ===== HELPERS ===============================================================
/** Replaces one object; all other objects stay as they are. */
function updateObject(
  state: WorkspaceState,
  objectId: string,
  updater: ObjectUpdater,
): WorkspaceState {
  return {
    ...state,
    objects: state.objects.map((object) => {
      return object.id === objectId ? updater(object) : object
    }),
  }
}

/** Copies an object into the first free spot and selects the copy. */
function duplicateObject(
  state: WorkspaceState,
  objectId: string,
  newObjectId: string,
): WorkspaceState {
  const source = state.objects.find((object) => object.id === objectId)
  if (!source) {
    return state
  }
  const { container } = source
  const { position } = findFreePlace(state.objects, container.layout)
  const duplicate: ObjectInstance = {
    ...source,
    container: { ...container, position },
    id: newObjectId,
  }
  return {
    ...state,
    objects: [...state.objects, duplicate],
    selectedObjectId: newObjectId,
  }
}

// ===== REDUCER ===============================================================
export function workspaceReducer(
  state: WorkspaceState,
  action: WorkspaceAction,
): WorkspaceState {
  switch (action.type) {
    case 'dashboard/update':
      return {
        ...state,
        dashboard: { ...state.dashboard, ...action.patch },
      }
    case 'dashboard/updateLayout':
      return {
        ...state,
        dashboard: {
          ...state.dashboard,
          layout: { ...state.dashboard.layout, ...action.patch },
        },
      }
    case 'object/add':
      return {
        ...state,
        objects: [...state.objects, action.object],
        selectedObjectId: action.object.id,
      }
    case 'object/duplicate':
      return duplicateObject(state, action.objectId, action.newObjectId)
    case 'object/remove':
      return {
        ...state,
        objects: state.objects.filter((object) => {
          return object.id !== action.objectId
        }),
        selectedObjectId:
          state.selectedObjectId === action.objectId
            ? findNeighborObjectId(state.objects, action.objectId)
            : state.selectedObjectId,
        selection:
          state.selection?.sourceChartId === action.objectId
            ? null
            : state.selection,
      }
    case 'object/select': {
      const objectExists =
        action.objectId === null ||
        state.objects.some((object) => object.id === action.objectId)
      return objectExists
        ? { ...state, selectedObjectId: action.objectId }
        : state
    }
    case 'object/updateContainer':
    case 'object/updateTitle':
      return updateObject(state, action.objectId, (object) => {
        return reduceObjectBase(object, action)
      })
    case 'selection/clear':
      return { ...state, selection: null }
    case 'selection/set': {
      const sourceExists = state.objects.some((object) => {
        return object.id === action.selection.sourceChartId
      })
      return sourceExists ? { ...state, selection: action.selection } : state
    }
    default:
      return updateObject(state, action.objectId, (object) => {
        return reduceObjectContent(object, action)
      })
  }
}
