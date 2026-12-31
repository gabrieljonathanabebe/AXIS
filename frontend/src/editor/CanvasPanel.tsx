import { LayoutDashboard, Plus } from 'lucide-react'
import { useMemo } from 'react'

import { resolvePage } from '@/dashboard/page'
import { useDatasets } from '@/datasets/useDatasets'
import { getPaintsCss } from '@/shared/blocks/fill'
import EmptyState from '@/shared/ui/display/EmptyState'
import Button from '@/shared/ui/primitives/Button'
import { resolveStyle } from '@/style/resolveStyle'
import { styleToTokens } from '@/style/styleToTokens'
import { VisualContext } from '@/visuals/definition/VisualContext'
import DashboardGrid from './DashboardGrid'
import InsertVisual from './InsertVisual'
import { useEditor } from './useEditor'

import type { CSSProperties } from 'react'
import type { EditorCommands } from './commands/commands'

// ===== TYPES =================================================================
type CanvasPanelProps = { commands: EditorCommands }

type PageStyle = CSSProperties & Record<'--page-gap' | '--page-padding', string>

// ===== COMPONENT =============================================================
/**
 * The page between the panels, in the style of the dashboard. It gives the
 * visuals what they read around them: datasets, style and data selection.
 * @param props The commands, for the menu of a visual.
 */
function CanvasPanel({ commands }: CanvasPanelProps) {
  const { dashboard, selection } = useEditor().state
  const { datasets } = useDatasets()
  const style = useMemo(() => resolveStyle(dashboard.style), [dashboard.style])
  const environment = useMemo(() => {
    return {
      datasets: datasets.map(({ dataset }) => dataset),
      selection,
      style,
    }
  }, [datasets, selection, style])
  const { background, spacing } = resolvePage(dashboard.page, style)
  const pageStyle: PageStyle = {
    ...styleToTokens(style),
    '--page-gap': `${spacing.gap}px`,
    '--page-padding': `${spacing.padding}px`,
    background: getPaintsCss(background ?? []),
  }
  return (
    <section aria-label="Canvas" className="canvas-panel" style={pageStyle}>
      <VisualContext value={environment}>
        {dashboard.visuals.length > 0 ? (
          <DashboardGrid commands={commands} />
        ) : (
          <EmptyState
            action={
              <InsertVisual
                placement="bottom"
                renderTrigger={(triggerProps) => (
                  <Button {...triggerProps} size="sm">
                    <Plus size={16} />
                    Insert visual
                  </Button>
                )}
              />
            }
            description="Add a chart or a card to start."
            icon={<LayoutDashboard />}
            iconVariant="illustration"
            title="This page is empty"
          />
        )}
      </VisualContext>
    </section>
  )
}

export default CanvasPanel
