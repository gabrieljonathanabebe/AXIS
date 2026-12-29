import Toolbar from '@/shared/ui/display/Toolbar'
import CommandButton from './commands/CommandButton'
import { useEditor } from './useEditor'

import type { EditorCommands } from './commands/commands'

type EditorToolbarProps = { commands: EditorCommands }

/** Toolbar of the Dashboards workspace: what concerns the whole dashboard. */
function EditorToolbar({ commands }: EditorToolbarProps) {
  const { state } = useEditor()
  return (
    <Toolbar
      center={state.dashboard.name}
      end={<CommandButton command={commands['layout.toggleInspector']} />}
      start={<CommandButton command={commands['layout.toggleNavigator']} />}
    />
  )
}

export default EditorToolbar
