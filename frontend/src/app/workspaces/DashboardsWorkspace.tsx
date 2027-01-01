import CanvasPanel from '@/editor/CanvasPanel'
import { useCommandShortcuts } from '@/editor/commands/useCommandShortcuts'
import { useEditorCommands } from '@/editor/commands/useEditorCommands'
import EditorDnd from '@/editor/EditorDnd'
import EditorToolbar from '@/editor/EditorToolbar'
import InspectorPanel from '@/editor/InspectorPanel'
import NavigatorPanel from '@/editor/NavigatorPanel'
import { useWorkspaceLayout } from '@/editor/useWorkspaceLayout'
import VisualProvider from '@/editor/VisualProvider'
import Workspace from './Workspace'

/** Workspace where a dashboard is edited: navigator, canvas, inspector. */
function DashboardsWorkspace() {
  const layout = useWorkspaceLayout()
  const commands = useEditorCommands(layout)
  useCommandShortcuts(commands)
  return (
    <EditorDnd>
      <Workspace toolbar={<EditorToolbar commands={commands} />}>
        <NavigatorPanel layout={layout.navigator} />
        <VisualProvider>
          <CanvasPanel commands={commands} />
          <InspectorPanel layout={layout.inspector} />
        </VisualProvider>
      </Workspace>
    </EditorDnd>
  )
}

export default DashboardsWorkspace
