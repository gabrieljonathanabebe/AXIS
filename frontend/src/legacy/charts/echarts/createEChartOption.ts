import { isRadialChartType } from '@/legacy/charts/chartDefinitions'
import { getColorEncodingMode } from '@/legacy/charts/getColorEncodingMode'
import { getValueLabel } from '@/legacy/charts/getEffectiveAggregation'
import { createChartContent } from './content/createChartContent'
import { createBrushOption } from './createBrushOption'
import { createGridOption } from './createGridOption'
import { createLegendOption } from './createLegendOption'
import { createTooltipOption } from './createTooltipOption'
import { resolveColor, resolvePalette } from './resolveColor'

import type { EChartsOption } from 'echarts'
import type { LegendEntry } from '@/legacy/charts/types'
import type { ChartContentContext } from './content/chartContentTypes'

// ===== CONSTANTS =============================================================
/** Length of every chart animation, in milliseconds. */
const ANIMATION_DURATION = 500

// ===== TYPES =================================================================
type EChartOptionContext = ChartContentContext & {
  /** Whether the chart animates; off while the system reduces motion. */
  animate: boolean
  chartId: string
  hiddenLegendNames: ReadonlySet<string>
}

/**
 * What a chart draws: the ECharts option for the canvas and the entries of
 * its HTML legend.
 */
export type EChartRender = {
  legend: LegendEntry[]
  option: EChartsOption
}

// ===== FUNCTION ==============================================================
/**
 * Translates a chart and its query results into one ECharts option and
 * the entries of its legend, which the chart shows as HTML.
 * @param context Chart, query results, selection, theme and whether it
 *   animates.
 * @returns The option and the legend entries.
 */
export function createEChartOption(context: EChartOptionContext): EChartRender {
  // ===== CONSTANTS ===========================================================
  const {
    animate,
    chartId,
    chartType,
    dataset,
    hiddenLegendNames,
    selection,
    spec,
    theme,
  } = context
  const { appearance } = spec
  const colorEncodingMode = getColorEncodingMode(
    chartType,
    spec.data.encoding,
    dataset.fields,
  )
  const isRadialChart = isRadialChartType(chartType)
  const isSelectionSource = selection?.sourceChartId === chartId
  const content = createChartContent(context)

  // ===== OPTION ==============================================================
  const option: EChartsOption = {
    animation: animate,
    animationDuration: ANIMATION_DURATION,
    animationEasing: 'cubicOut',
    backgroundColor: 'transparent',
    brush: createBrushOption(chartType, theme),

    color:
      colorEncodingMode === 'categorical'
        ? resolvePalette(appearance.dataColor.palette.colors)
        : [resolveColor(appearance.dataColor.color)],
    grid: isRadialChart ? undefined : createGridOption(),
    legend: createLegendOption(hiddenLegendNames),
    series: content.series,
    tooltip: createTooltipOption({
      chartType,
      fields: dataset.fields,
      isSelectionSource,
      selection,
      spec,
      valueLabel: getValueLabel(spec.data, dataset.fields),
    }),
    visualMap: content.visualMap,
    xAxis: content.xAxis,
    yAxis: content.yAxis,
  }

  // ===== RETURN ==============================================================
  return { legend: content.legend, option }
}
