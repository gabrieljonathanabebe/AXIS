import { PanelLeft, PanelRight, Redo2, Undo2 } from 'lucide-react'

import { useEditor } from '@/editor/useEditor'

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
  const { canRedo, canUndo, redo, undo } = useEditor()
  return {
    'history.redo': {
      icon: Redo2,
      isEnabled: canRedo,
      label: 'Redo',
      run: redo,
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
      shortcuts: [{ key: 'z', mod: true }],
    },
    'layout.toggleInspector': {
      icon: PanelRight,
      isEnabled: true,
      label: inspector.isCollapsed ? 'Show inspector' : 'Hide inspector',
      run: inspector.toggle,
      shortcuts: [{ key: 'b', mod: true, shift: true }],
    },
    'layout.toggleNavigator': {
      icon: PanelLeft,
      isEnabled: true,
      label: navigator.isCollapsed ? 'Show navigator' : 'Hide navigator',
      run: navigator.toggle,
      shortcuts: [{ key: 'b', mod: true }],
    },
  }
}
