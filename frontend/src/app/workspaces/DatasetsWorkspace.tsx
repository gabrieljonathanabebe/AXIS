import { Database } from 'lucide-react'

import EmptyState from '@/shared/ui/display/EmptyState'
import Toolbar from '@/shared/ui/display/Toolbar'
import Workspace from './Workspace'

/** Workspace where datasets are explored. */
function DatasetsWorkspace() {
  return (
    <Workspace toolbar={<Toolbar center="Datasets" />}>
      <EmptyState
        description="The profile and the table of a dataset will appear here."
        icon={<Database />}
        iconVariant="illustration"
        title="Datasets"
      />
    </Workspace>
  )
}

export default DatasetsWorkspace
