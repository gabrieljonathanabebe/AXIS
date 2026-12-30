import { Copy, PanelLeft, PanelRight, Redo2, Trash2, Undo2 } from 'lucide-react'

import { useEditor } from '@/editor/useEditor'
import { copyVisual, findVisual } from '@/visuals/visual'

import type { UseWorkspaceLayoutResult } from '@/editor/useWorkspaceLayout'
import type { EditorCommands } from './commands'

/**
 * Defines every command of the editor once, for buttons and shortcuts.
 * @param layout Layout of the panels.
 * @returns The commands by ID.
 */
export function useEditorCommands(
  layout: UseWorkspaceLayoutResult,
): EditorCommands {
  const { inspector, navigator } = layout
  const { canRedo, canUndo, dispatch, redo, state, undo } = useEditor()
  const { visuals } = state.dashboard
  const visual = findVisual(visuals, state.activeVisualId)
  return {
    'history.redo': {
      icon: Redo2,
      isEnabled: canRedo,
      label: 'Redo',
      run: redo,
      scope: 'global',
      shortcuts: [
        { key: 'z', mod: true, shift: true },
        { key: 'y', mod: true },
      ],
    },
    'history.undo': {
      icon: Undo2,
      isEnabled: canUndo,
      label: 'Undo',
      run: undo,
      scope: 'global',
      shortcuts: [{ key: 'z', mod: true }],
    },
    'layout.toggleInspector': {
      icon: PanelRight,
      isEnabled: true,
      label: inspector.isCollapsed ? 'Show inspector' : 'Hide inspector',
      run: inspector.toggle,
      scope: 'global',
      shortcuts: [{ key: 'b', mod: true, shift: true }],
    },
    'layout.toggleNavigator': {
      icon: PanelLeft,
      isEnabled: true,
      label: navigator.isCollapsed ? 'Show navigator' : 'Hide navigator',
      run: navigator.toggle,
      scope: 'global',
      shortcuts: [{ key: 'b', mod: true }],
    },
    'visual.delete': {
      icon: Trash2,
      isEnabled: visual !== null,
      label: 'Delete',
      run: () => {
        if (visual) {
          dispatch({ type: 'visual/remove', id: visual.id })
        }
      },
      scope: 'visual',
      shortcuts: [{ key: 'backspace' }, { key: 'delete' }],
    },
    'visual.duplicate': {
      icon: Copy,
      isEnabled: visual !== null,
      label: 'Duplicate',
      run: () => {
        if (visual) {
          dispatch({ type: 'visual/add', visual: copyVisual(visual, visuals) })
        }
      },
      scope: 'visual',
      shortcuts: [{ key: 'd', mod: true }],
    },
  }
}
