import { PanelLeft, PanelRight } from 'lucide-react'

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
  return {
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
