import { Blocks, Paintbrush } from 'lucide-react'
import { useState } from 'react'

import EmptyState from '@/shared/ui/display/EmptyState'
import Panel from '@/shared/ui/display/Panel'
import Tabs from './Tabs'

import type { PanelLayout } from '@/shared/ui/display/Panel'
import type { TabItem } from './Tabs'

// ===== TYPES =================================================================
type InspectorTab = 'format' | 'setup'

type InspectorPanelProps = { layout: PanelLayout }

// ===== CONSTANTS =============================================================
const TABS: TabItem<InspectorTab>[] = [
  {
    content: (
      <EmptyState
        description="The fields of the visual will appear here."
        size="sm"
        title="Setup"
      />
    ),
    icon: Blocks,
    label: 'Setup',
    value: 'setup',
  },
  {
    content: (
      <EmptyState
        description="The look of the visual will appear here."
        size="sm"
        title="Format"
      />
    ),
    icon: Paintbrush,
    label: 'Format',
    value: 'format',
  },
]

// ===== COMPONENT =============================================================
/** Right panel: data and look of the active visual. */
function InspectorPanel({ layout }: InspectorPanelProps) {
  const [tab, setTab] = useState<InspectorTab>('setup')
  return (
    <Panel label="Inspector" layout={layout} side="end">
      <Tabs items={TABS} label="Inspector" value={tab} onValueChange={setTab} />
    </Panel>
  )
}

export default InspectorPanel
