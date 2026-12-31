import { useReducer } from 'react'

import { DEFAULT_DASHBOARD } from '@/dashboard/dashboard'
import { editorHistoryReducer, initialEditorHistory } from './editorHistory'
import { EditorContext } from './useEditor'

import type { ReactNode } from 'react'
import type { Dashboard } from '@/dashboard/dashboard'
import type { EditorAction } from './editorReducer'
import type { UseEditorResult } from './useEditor'

// ===== TYPES =================================================================
type EditorProviderProps = {
  children: ReactNode
  initialDashboard?: Dashboard
}

// ===== COMPONENT =============================================================
/**
 * Holds the open dashboard with its undo steps. It stands outside the
 * error boundary, so a crash below it loses no unsaved change.
 * @param props The Dashboards workspace and the dashboard to start with, a
 *   new one by default.
 */
export function EditorProvider({
  children,
  initialDashboard = DEFAULT_DASHBOARD,
}: EditorProviderProps) {
  const [history, dispatchHistory] = useReducer(editorHistoryReducer, {
    ...initialEditorHistory,
    present: { ...initialEditorHistory.present, dashboard: initialDashboard },
  })

  /** Applies several changes as one undo step, e.g. those of Ask Cevyn. */
  function dispatchBatch(actions: EditorAction[]): void {
    dispatchHistory({ type: 'history/apply', actions, timestamp: Date.now() })
  }

  const result: UseEditorResult = {
    canRedo: history.future.length > 0,
    canUndo: history.past.length > 0,
    state: history.present,
    dispatch: (action) => dispatchBatch([action]),
    dispatchBatch,
    redo: () => dispatchHistory({ type: 'history/redo' }),
    undo: () => dispatchHistory({ type: 'history/undo' }),
  }
  return <EditorContext value={result}>{children}</EditorContext>
}
