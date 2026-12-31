import { ALargeSmall, Blocks, Paintbrush } from 'lucide-react'
import { useState } from 'react'

import NumberControl from '@/shared/ui/controls/NumberControl'
import EmptyState from '@/shared/ui/display/EmptyState'
import Panel from '@/shared/ui/display/Panel'
import Tabs from '@/shared/ui/primitives/Tabs'
import { findVisual } from '@/visuals/visual'
import { useEditor } from './useEditor'

import type { PanelLayout } from '@/shared/ui/display/Panel'
import type { TabItem } from '@/shared/ui/primitives/Tabs'

// ===== TYPES =================================================================
type InspectorTab = 'format' | 'setup'

type InspectorPanelProps = { layout: PanelLayout }

// ===== CONSTANTS =============================================================
/** Stands in for the format tab until it draws all parts of a visual. */
const TITLE_SIZE_CONTROL_FORM = {
  icon: ALargeSmall,
  kind: 'number',
  label: 'Size',
  max: 20,
  min: 11,
  unit: 'px',
} as const

// ===== COMPONENT =============================================================
/**
 * Right panel: data and look of the active visual. While none is active,
 * Format shows the look of the dashboard and Setup asks for a visual. Both
 * tabs always stay, and so does the choice between them.
 */
function InspectorPanel({ layout }: InspectorPanelProps) {
  const { dispatch, state } = useEditor()
  const { activeVisualId, dashboard } = state
  const visual = findVisual(dashboard.visuals, activeVisualId)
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
      content: visual ? (
        <div className="control" style={{ width: 120 }}>
          <span className="control-label">{TITLE_SIZE_CONTROL_FORM.label}</span>
          <NumberControl
            form={TITLE_SIZE_CONTROL_FORM}
            value={visual.title.textStyle.fontSize}
            onChange={(fontSize) => {
              const textStyle = { ...visual.title.textStyle, fontSize }
              dispatch({
                type: 'visual/update',
                id: visual.id,
                patch: { title: { textStyle } },
              })
            }}
          />
        </div>
      ) : (
        <EmptyState
          description="Select a visual to change its look."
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
