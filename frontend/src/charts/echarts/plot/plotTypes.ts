import type { EChartsOption } from 'echarts'
import type { ChartAppearance } from '@/charts/chartDefinition'
import type { ResolvedChartData } from '@/charts/data/resolveChartData'
import type { ChartResult } from '@/charts/data/useChartResult'
import type { LegendEntry } from '@/charts/echarts/createLegendOption'
import type { DataSelection } from '@/queries/selection/dataSelection'
import type { ResolvedStyle } from '@/style/resolveStyle'

// ===== TYPES =================================================================
/**
 * What a plot is built from: the resolved data and appearance, what the
 * queries returned, the selection and the style, e.g. for dimming.
 */
export type PlotInput = {
  appearance: ChartAppearance
  data: ResolvedChartData
  result: ChartResult
  selection: DataSelection | null
  style: ResolvedStyle
}

/**
 * The data part of the option: series, axes and color scale, what changes
 * with the size of the canvas, and the entries of the legend the chart
 * shows as HTML.
 */
export type PlotOption = {
  legend: LegendEntry[]
  media?: EChartsOption['media']
  series: NonNullable<EChartsOption['series']>
  visualMap?: EChartsOption['visualMap']
  xAxis?: EChartsOption['xAxis']
  yAxis?: EChartsOption['yAxis']
}
