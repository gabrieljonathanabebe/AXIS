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

// ===== CONSTANTS =============================================================
const VISUAL_TABS: TabItem<InspectorTab>[] = [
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

/** A dashboard has no data of its own, only a look. */
const DASHBOARD_TABS = VISUAL_TABS.filter(({ value }) => value === 'format')

// ===== COMPONENT =============================================================
/**
 * Right panel: data and look of the active visual, or the look of the
 * dashboard while none is active. The open tab stays for the next visual.
 */
function InspectorPanel({ layout }: InspectorPanelProps) {
  const { activeVisualId } = useEditor().state
  const [tab, setTab] = useState<InspectorTab>('setup')
  const isDashboard = activeVisualId === null
  return (
    <Panel label="Inspector" layout={layout} side="end">
      <Tabs
        items={isDashboard ? DASHBOARD_TABS : VISUAL_TABS}
        label="Inspector"
        value={isDashboard ? 'format' : tab}
        onValueChange={setTab}
      />
    </Panel>
  )
}

export default InspectorPanel
