import { LayoutDashboard, Plus } from 'lucide-react'

import { resolvePage } from '@/dashboard/page'
import { getPaintsCss } from '@/shared/blocks/fill'
import EmptyState from '@/shared/ui/display/EmptyState'
import Button from '@/shared/ui/primitives/Button'
import { styleToTokens } from '@/style/styleToTokens'
import { useVisualEnvironment } from '@/visuals/definition/useVisualEnvironment'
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
 * The page between the panels, in the style of the dashboard.
 * @param props The commands, for the menu of a visual.
 */
function CanvasPanel({ commands }: CanvasPanelProps) {
  const { dashboard } = useEditor().state
  const { style } = useVisualEnvironment(null)
  const { background, spacing } = resolvePage(dashboard.page, style)
  const pageStyle: PageStyle = {
    ...styleToTokens(style),
    '--page-gap': `${spacing.gap}px`,
    '--page-padding': `${spacing.padding}px`,
    background: getPaintsCss(background ?? []),
  }
  return (
    <section aria-label="Canvas" className="canvas-panel" style={pageStyle}>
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
    </section>
  )
}

export default CanvasPanel
