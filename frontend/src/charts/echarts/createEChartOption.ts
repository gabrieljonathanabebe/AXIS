import { createBrushOption } from './createBrushOption'
import { createColor } from './createColor'
import { createGridOption } from './createGridOption'
import { createLegendOption } from './createLegendOption'
import { createTooltipFormatter } from './createTooltipFormatter'
import { createTooltipOption } from './createTooltipOption'
import { createPlot } from './plot/createPlot'

import type { EChartsOption } from 'echarts'
import type { LegendEntry } from './createLegendOption'
import type { TooltipFormatter } from './createTooltipFormatter'
import type { PlotInput } from './plot/plotTypes'

// ===== TYPES =================================================================
type EChartOptionContext = PlotInput & {
  /** Whether the chart animates; off while the system reduces motion. */
  animate: boolean
  /** Names of the legend entries switched off. */
  hiddenNames: ReadonlySet<string>
  /** Id of the chart, the source of its selections. */
  visualId: string
}

/**
 * What a chart draws: the ECharts option for the canvas, the entries of
 * its HTML legend and the content of its tooltip.
 */
export type EChartRender = {
  legend: LegendEntry[]
  option: EChartsOption
  tooltip: TooltipFormatter
}

// ===== CONSTANTS =============================================================
/** Length of every chart animation, in milliseconds. */
const ANIMATION_DURATION = 500

// ===== FUNCTION ==============================================================
/**
 * Translates a chart into one ECharts option, the entries of its legend
 * and the formatter of its tooltip, which the chart shows as HTML.
 * @param context Resolved data and appearance, results, selection, style,
 *   whether it animates, hidden legend entries and its id.
 * @returns Option, legend entries and tooltip formatter.
 */
export function createEChartOption(context: EChartOptionContext): EChartRender {
  // ===== CONSTANTS ===========================================================
  const { animate, appearance, data, hiddenNames, selection, style, visualId } =
    context
  const { color, labels } = appearance.marks
  const plot = createPlot(context)

  // ===== OPTION ==============================================================
  const option: EChartsOption = {
    animation: animate,
    animationDuration: ANIMATION_DURATION,
    animationEasing: 'cubicOut',
    backgroundColor: 'transparent',
    brush: createBrushOption(data, style),
    color:
      data.colorMode === 'categorical'
        ? (color.palette ?? style.palette)
        : [createColor(color.single) ?? ''],
    grid:
      data.type.coordinates === 'radial' ? undefined : createGridOption(labels),
    legend: createLegendOption(hiddenNames),
    media: plot.media,
    series: plot.series,
    toolbox: { show: false },
    tooltip: createTooltipOption(appearance.tooltip, data.type),
    visualMap: plot.visualMap,
    xAxis: plot.xAxis,
    yAxis: plot.yAxis,
  }

  // ===== RETURN ==============================================================
  return {
    legend: plot.legend,
    option,
    tooltip: createTooltipFormatter({ appearance, data, selection, visualId }),
  }
}
