import { Blocks, Paintbrush } from 'lucide-react'
import { useState } from 'react'

import EmptyState from '@/shared/ui/display/EmptyState'
import Panel from '@/shared/ui/display/Panel'
import Tabs from './Tabs'
import { useEditor } from './useEditor'

import type { PanelLayout } from '@/shared/ui/display/Panel'
import type { TabItem } from './Tabs'

// ===== TYPES =================================================================
type InspectorTab = 'format' | 'setup'

type InspectorPanelProps = { layout: PanelLayout }

// ===== COMPONENT =============================================================
/**
 * Right panel: data and look of the active visual. While none is active,
 * Format shows the look of the dashboard and Setup asks for a visual. Both
 * tabs always stay, and so does the choice between them.
 */
function InspectorPanel({ layout }: InspectorPanelProps) {
  const { activeVisualId } = useEditor().state
  const [tab, setTab] = useState<InspectorTab>('setup')
  const tabs: TabItem<InspectorTab>[] = [
    {
      content: (
        <EmptyState
          description={
            activeVisualId === null
              ? 'Select a visual to choose its fields.'
              : 'The fields of the visual will appear here.'
          }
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
          description="The look of the visual or the dashboard will appear here."
          size="sm"
          title="Format"
        />
      ),
      icon: Paintbrush,
      label: 'Format',
      value: 'format',
    },
  ]
  return (
    <Panel label="Inspector" layout={layout} side="end">
      <Tabs items={tabs} label="Inspector" value={tab} onValueChange={setTab} />
    </Panel>
  )
}

export default InspectorPanel
