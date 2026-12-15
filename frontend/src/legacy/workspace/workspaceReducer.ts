import { resolveStyle } from '@/legacy/dashboardStyle/resolveStyle'
import { GRAPHITE } from '@/legacy/dashboardStyle/styleRecipes'
import { reduceObjectBase } from '@/legacy/objects/object'
import { findObject, hasObject } from '@/legacy/objects/objectList'
import { reduceObjectContent } from '@/legacy/objects/objectRegistry'
import { findFreePlace, findNeighborObjectId } from './chartLayout'

import type { ObjectInstance } from '@/legacy/objects/objectRegistry'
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
/**
 * Replaces one object; all other objects stay as they are. An unknown ID
 * or an unchanged object leaves the state, so no empty undo step is made.
 */
function updateObject(
  state: WorkspaceState,
  objectId: string,
  updater: ObjectUpdater,
): WorkspaceState {
  const object = findObject(state.objects, objectId)
  const updated = object ? updater(object) : null
  if (!updated || updated === object) {
    return state
  }
  return {
    ...state,
    objects: state.objects.map((current) => {
      return current.id === objectId ? updated : current
    }),
  }
}

/** Copies an object into the first free spot and selects the copy. */
function duplicateObject(
  state: WorkspaceState,
  objectId: string,
  newObjectId: string,
): WorkspaceState {
  const source = findObject(state.objects, objectId)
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
      if (!hasObject(state.objects, action.objectId)) {
        return state
      }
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
        action.objectId === null || hasObject(state.objects, action.objectId)
      return objectExists
        ? { ...state, selectedObjectId: action.objectId }
        : state
    }
    case 'object/updateContainer':
      return updateObject(state, action.objectId, (object) => {
        return reduceObjectBase(object, action)
      })
    case 'selection/clear':
      return { ...state, selection: null }
    case 'selection/set': {
      const sourceExists = hasObject(
        state.objects,
        action.selection.sourceChartId,
      )
      return sourceExists ? { ...state, selection: action.selection } : state
    }
    default:
      return updateObject(state, action.objectId, (object) => {
        return reduceObjectContent(object, action)
      })
  }
}
