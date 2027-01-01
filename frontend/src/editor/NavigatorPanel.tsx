import { Sparkles, Table2 } from 'lucide-react'
import { useState } from 'react'

import EmptyState from '@/shared/ui/display/EmptyState'
import Panel from '@/shared/ui/display/Panel'
import Tabs from '@/shared/ui/primitives/Tabs'

import type { PanelLayout } from '@/shared/ui/display/Panel'
import type { TabItem } from '@/shared/ui/primitives/Tabs'

// ===== TYPES =================================================================
type NavigatorTab = 'ask' | 'data'

type NavigatorPanelProps = { layout: PanelLayout }

// ===== CONSTANTS =============================================================
const TABS: TabItem<NavigatorTab>[] = [
  {
    content: (
      <EmptyState
        description="Datasets and their fields will appear here."
        size="sm"
        title="Data"
      />
    ),
    icon: Table2,
    label: 'Data',
    value: 'data',
  },
  {
    content: (
      <EmptyState
        description="Questions to your data will appear here."
        size="sm"
        title="Ask"
      />
    ),
    icon: Sparkles,
    label: 'Ask',
    value: 'ask',
  },
]

// ===== COMPONENT =============================================================
/** Left panel: where the data comes from, and the assistant. */
function NavigatorPanel({ layout }: NavigatorPanelProps) {
  const [tab, setTab] = useState<NavigatorTab>('data')
  return (
    <Panel label="Navigator" layout={layout} side="start">
      <Tabs items={TABS} label="Navigator" value={tab} onValueChange={setTab} />
    </Panel>
  )
}

export default NavigatorPanel
