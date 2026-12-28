import EmptyState from '@/shared/ui/display/EmptyState'
import Panel from '@/shared/ui/display/Panel'

import type { PanelLayout } from '@/shared/ui/display/Panel'

type NavigatorPanelProps = { layout: PanelLayout }

/** Left panel: where the data comes from, and the assistant. */
function NavigatorPanel({ layout }: NavigatorPanelProps) {
  return (
    <Panel label="Navigator" layout={layout} side="start">
      <EmptyState
        description="Datasets and their fields will appear here."
        size="sm"
        title="Data"
      />
    </Panel>
  )
}

export default NavigatorPanel
