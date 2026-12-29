import { createContext, use } from 'react'

import type { EditorAction, EditorState } from './editorReducer'

// ===== TYPES =================================================================
/** The editor and how to change it; `dispatchBatch` makes one undo step. */
export type UseEditorResult = {
  canRedo: boolean
  canUndo: boolean
  state: EditorState
  dispatch: (action: EditorAction) => void
  dispatchBatch: (actions: EditorAction[]) => void
  redo: () => void
  undo: () => void
}

// ===== CONTEXT ===============================================================
/** Editor of the open dashboard, provided by `EditorProvider`. */
export const EditorContext = createContext<UseEditorResult | null>(null)

/**
 * Reads the editor; every panel of the workspace shares the same one.
 * @returns State, undo and redo, and the functions that change the editor.
 */
export function useEditor(): UseEditorResult {
  const result = use(EditorContext)
  if (!result) {
    throw new Error('useEditor needs an EditorProvider above it.')
  }
  return result
}
