import { findVisual } from '@/visuals/visual'
import { editorReducer, initialEditorState } from './editorReducer'

import type { EditorAction, EditorState } from './editorReducer'

// ===== TYPES =================================================================
/** What undo brings back; the data selection is no part of it. */
type EditorSnapshot = Pick<EditorState, 'activeVisualId' | 'dashboard'>

/** Last change that a quick repetition may join. */
type QuickEdit = { key: string; timestamp: number }

/** The editor with the steps before and after its present state. */
export type EditorHistoryState = {
  future: EditorSnapshot[]
  lastEdit: QuickEdit | null
  past: EditorSnapshot[]
  present: EditorState
}

/** `history/apply` turns all of its actions into one step. */
type EditorHistoryAction =
  | { type: 'history/apply'; actions: EditorAction[]; timestamp: number }
  | { type: 'history/redo' }
  | { type: 'history/undo' }

// ===== CONSTANTS =============================================================
/** Time in milliseconds in which the same edit joins the last step. */
const COALESCE_WINDOW_MS = 500

const HISTORY_LIMIT = 100

/** Editor with a new dashboard and nothing to undo. */
export const initialEditorHistory: EditorHistoryState = {
  future: [],
  lastEdit: null,
  past: [],
  present: initialEditorState,
}

// ===== HELPERS ===============================================================
/**
 * Names what an edit changes, so quick edits of the same thing become one
 * step, e.g. a drag or a color picker. A new type or new data always is a
 * step of its own, as are several actions at once.
 * @param actions Actions of one step.
 * @returns E.g. `visual/update:<id>:appearance.legend`, or null.
 */
function getCoalesceKey(actions: EditorAction[]): string | null {
  const [action, ...others] = actions
  if (others.length > 0) {
    return null
  }
  if (action?.type === 'dashboard/update') {
    return [action.type, ...Object.keys(action.patch).toSorted()].join(':')
  }
  if (action?.type !== 'visual/update') {
    return null
  }
  const { data, type, ...parts } = action.patch
  if (data || type) {
    return null
  }
  const keys = Object.entries(parts).flatMap(([part, values]) => {
    return Object.keys(values).map((key) => `${part}.${key}`)
  })
  return [action.type, action.id, ...keys.toSorted()].join(':')
}

/** Keeps the part of the state that undo brings back. */
function createSnapshot(state: EditorState): EditorSnapshot {
  const { activeVisualId, dashboard } = state
  return { activeVisualId, dashboard }
}

/**
 * Brings a snapshot back; the data selection stays while its visual exists.
 * @param state State before undo or redo.
 * @param snapshot Step to bring back.
 * @returns The state of that step.
 */
function restoreSnapshot(
  state: EditorState,
  snapshot: EditorSnapshot,
): EditorState {
  const sourceId = state.selection?.sourceVisualId ?? null
  const source = findVisual(snapshot.dashboard.visuals, sourceId)
  return { ...snapshot, selection: source ? state.selection : null }
}

/**
 * Applies actions as one step. Only a changed document makes a step: what
 * is active or selected does not, and keeps the steps for redo.
 * @param history History before the change.
 * @param actions Actions of the step.
 * @param timestamp Time of the change in milliseconds.
 * @returns The history after the change, or the same one.
 */
function applyActions(
  history: EditorHistoryState,
  actions: EditorAction[],
  timestamp: number,
): EditorHistoryState {
  const { lastEdit, past } = history
  const present = actions.reduce(editorReducer, history.present)
  if (present === history.present) {
    return history
  }
  if (present.dashboard === history.present.dashboard) {
    return { ...history, present }
  }
  const key = getCoalesceKey(actions)
  const joinsLastStep =
    key !== null &&
    key === lastEdit?.key &&
    timestamp - lastEdit.timestamp < COALESCE_WINDOW_MS
  return {
    future: [],
    lastEdit: key === null ? null : { key, timestamp },
    past: joinsLastStep
      ? past
      : [...past, createSnapshot(history.present)].slice(-HISTORY_LIMIT),
    present,
  }
}

/** Goes one step back; without one the history stays the same. */
function undo(history: EditorHistoryState): EditorHistoryState {
  const { future, past, present } = history
  const previous = past.at(-1)
  return previous
    ? {
        future: [createSnapshot(present), ...future],
        lastEdit: null,
        past: past.slice(0, -1),
        present: restoreSnapshot(present, previous),
      }
    : history
}

/** Goes one undone step forward; without one the history stays the same. */
function redo(history: EditorHistoryState): EditorHistoryState {
  const { past, present } = history
  const [next, ...future] = history.future
  return next
    ? {
        future,
        lastEdit: null,
        past: [...past, createSnapshot(present)],
        present: restoreSnapshot(present, next),
      }
    : history
}

// ===== REDUCER ===============================================================
/**
 * Runs the editor with undo and redo.
 * @param history History before the action.
 * @param action Change of the editor, undo or redo.
 * @returns The new history, or the same one without an effect.
 */
export function editorHistoryReducer(
  history: EditorHistoryState,
  action: EditorHistoryAction,
): EditorHistoryState {
  switch (action.type) {
    case 'history/apply':
      return applyActions(history, action.actions, action.timestamp)
    case 'history/redo':
      return redo(history)
    case 'history/undo':
      return undo(history)
  }
}
