import type {
  DashboardCanvas,
  StyleRecipe,
} from '@/legacy/dashboardStyle/types'
import type { DataField } from '@/legacy/datasets/types'
import type { ObjectBaseAction } from '@/legacy/objects/object'
import type {
  ObjectContentAction,
  ObjectInstance,
} from '@/legacy/objects/objectRegistry'
import type { DataSelection } from '@/legacy/queries/selection/types'
import type { Layout } from '@/legacy/shared/layout'

// ===== STATE =================================================================
export type WorkspaceState = {
  dashboard: DashboardSpec
  objects: ObjectInstance[]
  selectedObjectId: string | null
  selection: DataSelection | null
}

// ===== ACTIONS ===============================================================
export type WorkspaceAction =
  | ObjectBaseAction
  | ObjectContentAction
  | {
      type: 'dashboard/update'
      patch: Partial<Pick<DashboardSpec, 'canvas' | 'name' | 'style'>>
    }
  | {
      type: 'dashboard/updateLayout'
      patch: Partial<DashboardSpec['layout']>
    }
  | {
      type: 'object/add'
      object: ObjectInstance
    }
  | {
      type: 'object/duplicate'
      objectId: string
      newObjectId: string
    }
  | {
      type: 'object/remove'
      objectId: string
    }
  | {
      type: 'object/select'
      objectId: string | null
    }
  | {
      type: 'selection/clear'
    }
  | {
      type: 'selection/set'
      selection: DataSelection
    }

/**
 * What the canvas changes as a whole: which object is selected, the data
 * selection and the dashboard with its style; an object changes its
 * container through its own actions.
 */
export type CanvasActions = {
  applyStyle: (recipe: StyleRecipe) => void
  clearSelection: () => void
  selectData: (selection: DataSelection) => void
  selectObject: (objectId: string | null) => void
  updateDashboard: (
    patch: Partial<Pick<DashboardSpec, 'canvas' | 'name'>>,
  ) => void
  updateDashboardLayout: (patch: Partial<DashboardLayout>) => void
}

// ===== HISTORY ===============================================================
export type WorkspaceSnapshot = Pick<
  WorkspaceState,
  'dashboard' | 'objects' | 'selectedObjectId'
>

export type WorkspaceHistoryState = {
  future: WorkspaceSnapshot[]
  lastCoalesceKey: string | null
  lastTimestamp: number
  past: WorkspaceSnapshot[]
  present: WorkspaceState
}

export type WorkspaceHistoryAction =
  | {
      type: 'history/apply'
      action: WorkspaceAction
      timestamp: number
    }
  | {
      type: 'history/applyBatch'
      actions: WorkspaceAction[]
      timestamp: number
    }
  | {
      type: 'history/redo'
    }
  | {
      type: 'history/undo'
    }

// ===== DASHBOARD =============================================================
/** Spacing of the dashboard canvas, e.g. the gap between objects. */
export type DashboardLayout = Pick<Layout, 'gap'>

export type DashboardSpec = {
  canvas: DashboardCanvas
  layout: DashboardLayout
  name: string
  style: StyleRecipe
}

export type ObjectLayoutMode = 'move' | ObjectResizeDirection

type ObjectResizeDirection = 'e' | 'n' | 'ne' | 'nw' | 's' | 'se' | 'sw' | 'w'

// ===== DRAG AND DROP =========================================================
export type DragPayload =
  | {
      kind: 'field'
      field: DataField
    }
  | {
      kind: 'object-layout'
      mode: ObjectLayoutMode
      objectId: string
    }

export type ActiveDrag = DragPayload | null
