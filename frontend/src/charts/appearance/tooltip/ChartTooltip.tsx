import { getSurfaceStyle } from '@/shared/blocks/surface'
import { getTextStyleCss } from '@/shared/blocks/textStyle'
import SurfaceLayers from '@/shared/ui/display/SurfaceLayers'

import type { TooltipContent } from '@/charts/echarts/createTooltipFormatter'
import type { TooltipAppearance } from './tooltip'

import './ChartTooltip.css'

// ===== TYPES =================================================================
type ChartTooltipProps = {
  appearance: TooltipAppearance
  content: TooltipContent
}

// ===== COMPONENT =============================================================
/**
 * The tooltip of a chart on its own surface: the heading, e.g. the
 * category, then one line per value with the color of its mark. ECharts
 * only places the element; blur, grain and border come from the layers.
 * @param props Resolved tooltip appearance and the content to show.
 */
function ChartTooltip({ appearance, content }: ChartTooltipProps) {
  const { spacing, textStyle } = appearance
  return (
    <div
      className="surface chart-tooltip"
      style={{
        ...getSurfaceStyle(appearance),
        ...getTextStyleCss(textStyle),
        gap: spacing.gap,
        padding: spacing.padding,
      }}
    >
      <SurfaceLayers surface={appearance}>
        {content.heading ? (
          <div className="chart-tooltip-heading">{content.heading}</div>
        ) : null}
        {content.rows.map((row, index) => (
          <div className="chart-tooltip-row" key={index}>
            <span className="chart-tooltip-label">
              {row.color ? (
                <span
                  aria-hidden="true"
                  className="chart-tooltip-marker"
                  style={{ background: row.color }}
                />
              ) : null}
              {row.label}
            </span>
            <strong className="chart-tooltip-value">{row.value}</strong>
          </div>
        ))}
      </SurfaceLayers>
    </div>
  )
}

export default ChartTooltip
