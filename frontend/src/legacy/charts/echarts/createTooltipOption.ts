import { getChartDefinition } from '@/legacy/charts/chartDefinitions'
import { getColorCss } from '@/legacy/shared/colorValue'
import { getSurfaceCssText } from '@/legacy/shared/surface'
import { FONT_WEIGHT_VALUES } from '@/legacy/shared/textStyle'
import { createTooltipFormatter } from './createTooltipFormatter'

import type { TooltipComponentOption } from 'echarts'
import type { ChartSpec, ChartType } from '@/legacy/charts/types'
import type { DataField } from '@/legacy/datasets/types'
import type { DataSelection } from '@/legacy/queries/selection/types'

// ===== TYPES =================================================================
type CreateTooltipOptionsParams = {
  chartType: ChartType
  fields: DataField[]
  isSelectionSource: boolean
  selection: DataSelection | null
  spec: ChartSpec
  valueLabel: string | undefined
}

// ===== FUNCTION ==============================================================
/**
 * Creates the tooltip of a chart from the spec: its content, and its look
 * as CSS of the shared building blocks, since ECharts renders the element.
 * The values take the color and weight of the text style; the labels fade
 * that color in the CSS of the chart.
 */
export function createTooltipOption({
  chartType,
  fields,
  isSelectionSource,
  selection,
  spec,
  valueLabel,
}: CreateTooltipOptionsParams): TooltipComponentOption {
  const { tooltip } = spec.interaction
  const { tooltip: tooltipAppearance } = spec.appearance
  const { layout, textStyle } = tooltipAppearance
  const textColor = getColorCss(textStyle.color)
  return {
    appendTo: 'body',
    backgroundColor: 'transparent',
    borderWidth: 0,
    extraCssText: [
      `--chart-tooltip-gap: ${layout.gap}px`,
      `--chart-tooltip-text: ${textColor}`,
      `--chart-tooltip-value-weight: ${FONT_WEIGHT_VALUES[textStyle.fontWeight]}`,
      getSurfaceCssText(tooltipAppearance),
    ].join(';'),
    formatter: createTooltipFormatter({
      chartType,
      fields,
      isSelectionSource,
      selection,
      spec,
      valueLabel,
    }),
    padding: layout.padding,
    show: tooltip.enabled,
    showDelay: tooltip.delay,
    textStyle: {
      color: textColor,
      fontSize: textStyle.fontSize,
      fontStyle: textStyle.fontStyle,
    },
    trigger: getChartDefinition(chartType).tooltipTrigger,
  }
}
