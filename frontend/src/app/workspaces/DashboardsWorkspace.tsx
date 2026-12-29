import { LayoutDashboard } from 'lucide-react'

import { useCommandShortcuts } from '@/editor/commands/useCommandShortcuts'
import { useEditorCommands } from '@/editor/commands/useEditorCommands'
import EditorToolbar from '@/editor/EditorToolbar'
import InspectorPanel from '@/editor/InspectorPanel'
import NavigatorPanel from '@/editor/NavigatorPanel'
import { useWorkspaceLayout } from '@/editor/useWorkspaceLayout'
import EmptyState from '@/shared/ui/display/EmptyState'
import Workspace from './Workspace'

/** Workspace where a dashboard is edited: navigator, canvas, inspector. */
function DashboardsWorkspace() {
  const layout = useWorkspaceLayout()
  const commands = useEditorCommands(layout)
  useCommandShortcuts(commands)
  return (
    <Workspace toolbar={<EditorToolbar commands={commands} />}>
      <NavigatorPanel layout={layout.navigator} />
      <EmptyState
        description="The page with its visuals will appear here."
        icon={<LayoutDashboard />}
        iconVariant="illustration"
        title="Canvas"
      />
      <InspectorPanel layout={layout.inspector} />
    </Workspace>
  )
}

export default DashboardsWorkspace
