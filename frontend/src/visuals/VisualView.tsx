import { getSurfaceStyle } from '@/shared/blocks/surface'
import ErrorBoundary from '@/shared/ui/display/ErrorBoundary'
import SurfaceLayers from '@/shared/ui/display/SurfaceLayers'
import { resolveContainer } from './container'
import { useVisualEnvironment } from './definition/useVisualEnvironment'
import { getVisualDefinition } from './registry'
import { resolveTitle } from './titleSection'
import { getVisualTitle } from './visual'
import VisualTitle from './VisualTitle'

import type { SurfaceStyle } from '@/shared/blocks/surface'
import type { VisualContentProps } from './definition/visualDefinition'
import type { Visual } from './visual'
import type { TitleEditing } from './VisualTitle'

// ===== TYPES =================================================================
type VisualViewProps = VisualContentProps<Visual> & {
  titleEditing?: TitleEditing
}

/** Look of the surface, and the room inside it. */
type VisualViewStyle = SurfaceStyle &
  Record<'--visual-gap' | '--visual-padding', string>

// ===== COMPONENT =============================================================
/**
 * A visual as viewers see it: its surface, its title and the content of
 * its kind. A content that fails to draw shows a message and leaves the
 * other visuals alone.
 * @param props The visual and the callback for a data selection; only an
 *   editor passes `titleEditing`.
 */
function VisualView({ titleEditing, visual, onSelectData }: VisualViewProps) {
  const { dataset, style } = useVisualEnvironment(visual.data.datasetId)
  const { Content, resolveData } = getVisualDefinition(visual.kind)
  const container = resolveContainer(visual.container, style)
  const data = resolveData(visual, dataset?.fields ?? [])
  const viewStyle: VisualViewStyle = {
    ...getSurfaceStyle(container),
    '--visual-gap': `${container.spacing.gap}px`,
    '--visual-padding': `${container.spacing.padding}px`,
  }
  return (
    <div className="visual surface" style={viewStyle}>
      <SurfaceLayers surface={container}>
        <VisualTitle
          editing={titleEditing}
          text={getVisualTitle(visual, data)}
          title={resolveTitle(visual.title, style)}
        />
        <div className="visual-content">
          <ErrorBoundary>
            <Content visual={visual} onSelectData={onSelectData} />
          </ErrorBoundary>
        </div>
      </SurfaceLayers>
    </div>
  )
}

export default VisualView
