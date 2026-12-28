import EmptyState from '@/shared/ui/display/EmptyState'
import Panel from '@/shared/ui/display/Panel'

import type { PanelLayout } from '@/shared/ui/display/Panel'

type InspectorPanelProps = { layout: PanelLayout }

/** Right panel: data and look of the active visual. */
function InspectorPanel({ layout }: InspectorPanelProps) {
  return (
    <Panel label="Inspector" layout={layout} side="end">
      <EmptyState
        description="The fields of the visual will appear here."
        size="sm"
        title="Setup"
      />
    </Panel>
  )
}

export default InspectorPanel
