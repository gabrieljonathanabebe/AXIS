import { Plus } from 'lucide-react'

import Toolbar from '@/shared/ui/display/Toolbar'
import EditableText from '@/shared/ui/primitives/EditableText'
import IconButton from '@/shared/ui/primitives/IconButton'
import CommandButton from './commands/CommandButton'
import InsertVisual from './InsertVisual'
import { useEditor } from './useEditor'

import type { EditorCommands } from './commands/commands'

type EditorToolbarProps = { commands: EditorCommands }

/** Toolbar of the Dashboards workspace: what concerns the whole dashboard. */
function EditorToolbar({ commands }: EditorToolbarProps) {
  const { dispatch, state } = useEditor()
  const { name } = state.dashboard

  /** Renames the dashboard; an empty name keeps the old one. */
  function handleNameCommit(nextName: string): void {
    if (nextName) {
      dispatch({ type: 'dashboard/update', patch: { name: nextName } })
    }
  }

  return (
    <Toolbar
      center={
        <EditableText
          label="Dashboard name"
          placeholder="Untitled dashboard"
          value={name}
          onCommit={handleNameCommit}
        />
      }
      end={<CommandButton command={commands['layout.toggleInspector']} />}
      start={
        <>
          <CommandButton command={commands['layout.toggleNavigator']} />
          <span className="toolbar-divider" />
          <InsertVisual
            renderTrigger={(triggerProps) => (
              <IconButton
                {...triggerProps}
                label="Insert visual"
                size="sm"
                variant="ghost"
              >
                <Plus size={16} />
              </IconButton>
            )}
          />
          <CommandButton command={commands['history.undo']} />
          <CommandButton command={commands['history.redo']} />
        </>
      }
    />
  )
}

export default EditorToolbar
