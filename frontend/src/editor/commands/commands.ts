import type { LucideIcon } from 'lucide-react'

/** Keys of a command; `mod` is ⌘ on a Mac and Ctrl elsewhere. */
export type CommandShortcut = {
  key: string
  mod?: boolean
  shift?: boolean
}

/** Where the shortcuts work: everywhere, or with the focus on the canvas. */
type CommandScope = 'global' | 'visual'

/** Everything that runs by button and by shortcut. */
type EditorCommandId =
  | 'history.redo'
  | 'history.undo'
  | 'layout.toggleInspector'
  | 'layout.toggleNavigator'
  | 'visual.delete'
  | 'visual.duplicate'

/** One command; `label` says what it does now, e.g. "Hide navigator". */
export type EditorCommand = {
  icon: LucideIcon
  isEnabled: boolean
  label: string
  run: () => void
  scope: CommandScope
  shortcuts: CommandShortcut[]
}

/** Every command of the editor by its ID. */
export type EditorCommands = Record<EditorCommandId, EditorCommand>
