import { Blocks, Paintbrush } from 'lucide-react'
import { useState } from 'react'

import { CONTROLS } from '@/shared/ui/controls/controls'
import EmptyState from '@/shared/ui/display/EmptyState'
import Panel from '@/shared/ui/display/Panel'
import { FormProvider } from '@/shared/ui/form/formEnvironment'
import Tabs from '@/shared/ui/primitives/Tabs'
import { useVisualEnvironment } from '@/visuals/definition/useVisualEnvironment'
import { findVisual, getVisualTitle } from '@/visuals/visual'
import VisualFormat from '@/visuals/VisualFormat'
import { createFormContext } from '@/visuals/visualSections'
import { useEditor } from './useEditor'

import type { PanelLayout } from '@/shared/ui/display/Panel'
import type { TabItem } from '@/shared/ui/primitives/Tabs'
import type { VisualKind } from '@/visuals/visual'

// ===== TYPES =================================================================
type InspectorTab = 'format' | 'setup'

/** Section that was open last, by kind of visual. */
type OpenSections = Partial<Record<VisualKind, string>>

type InspectorPanelProps = { layout: PanelLayout }

// ===== CONSTANTS =============================================================
const FORM_ENVIRONMENT = { controls: CONTROLS }

// ===== COMPONENT =============================================================
/**
 * Right panel: data and look of the active visual. While none is active,
 * Format shows the look of the dashboard and Setup asks for a visual. Both
 * tabs always stay, and so does the choice between them; the open section
 * is remembered for each kind of visual.
 */
function InspectorPanel({ layout }: InspectorPanelProps) {
  const { dispatch, state } = useEditor()
  const { activeVisualId, dashboard } = state
  const [tab, setTab] = useState<InspectorTab>('setup')
  const [openSections, setOpenSections] = useState<OpenSections>({})
  const visual = findVisual(dashboard.visuals, activeVisualId)
  const { dataset, style } = useVisualEnvironment(
    visual?.data.datasetId ?? null,
  )
  const context =
    visual && createFormContext(visual, dataset?.fields ?? [], style)
  const type = context?.setup.type

  const tabs: TabItem<InspectorTab>[] = [
    {
      content: (
        <EmptyState
          description={
            visual
              ? 'The fields of the visual will appear here.'
              : 'Select a visual to choose its fields.'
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
      content: context ? (
        <VisualFormat
          context={context}
          sectionKey={openSections[context.visual.kind]}
          onSectionChange={(key) =>
            setOpenSections({ ...openSections, [context.visual.kind]: key })
          }
          onUpdate={(patch) =>
            dispatch({ type: 'visual/update', id: context.visual.id, patch })
          }
        />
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
      <header className="inspector-head">
        <h1 className="inspector-title">
          {context
            ? getVisualTitle(context.visual, context.setup.data)
            : 'Dashboard'}
        </h1>
        {type ? (
          <span className="inspector-type">
            <type.icon size={14} />
            {type.label}
          </span>
        ) : null}
      </header>
      <FormProvider value={FORM_ENVIRONMENT}>
        <Tabs
          items={tabs}
          label="Inspector"
          value={tab}
          onValueChange={setTab}
        />
      </FormProvider>
    </Panel>
  )
}

export default InspectorPanel
