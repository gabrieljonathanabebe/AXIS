import IconButton from '@/shared/ui/primitives/IconButton'
import { formatShortcut } from './formatShortcut'

import type { EditorCommand } from './commands'

type CommandButtonProps = { command: EditorCommand }

/**
 * Shows a command as an icon button. The tooltip names its first
 * shortcut, e.g. "Undo (⌘Z)".
 */
function CommandButton({ command }: CommandButtonProps) {
  const { icon: Icon, isEnabled, label, run, shortcuts } = command
  const [shortcut] = shortcuts
  return (
    <IconButton
      disabled={!isEnabled}
      label={label}
      size="sm"
      title={shortcut ? `${label} (${formatShortcut(shortcut)})` : label}
      variant="ghost"
      onClick={run}
    >
      <Icon size={16} />
    </IconButton>
  )
}

export default CommandButton
