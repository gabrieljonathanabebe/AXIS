import { LayoutDashboard } from 'lucide-react'

import EmptyState from '@/shared/ui/display/EmptyState'
import Toolbar from '@/shared/ui/display/Toolbar'
import Workspace from './Workspace'

/** Workspace where a dashboard is edited. */
function DashboardsWorkspace() {
  return (
    <Workspace toolbar={<Toolbar center="Untitled dashboard" />}>
      <EmptyState
        description="The page with its visuals will appear here."
        icon={<LayoutDashboard />}
        iconVariant="illustration"
        title="Canvas"
      />
    </Workspace>
  )
}

export default DashboardsWorkspace
