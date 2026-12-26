import { createAxisLabelFormatter } from './createAxisLabelFormatter'
import { createStrokeStyleOption } from './createStrokeStyleOption'
import { createTextStyleOption } from './createTextStyleOption'

import type { XAxisComponentOption, YAxisComponentOption } from 'echarts'
import type { AxisAppearance } from '@/charts/appearance/axes/axis'
import type { ChartAppearance } from '@/charts/chartDefinition'
import type { ResolvedChartData } from '@/charts/data/resolveChartData'

// ===== TYPES =================================================================
type CreateAxesOptionsParams = {
  appearance: ChartAppearance
  categories: string[]
  data: ResolvedChartData
}

type AxesOptions = {
  xAxis: XAxisComponentOption
  yAxis: YAxisComponentOption
}

// ===== HELPERS ===============================================================
/**
 * Shows every n-th category, so about the chosen number of labels stand.
 * @param tickCount Chosen number of labels, or null for ECharts.
 * @param categoryCount Number of categories on the axis.
 * @returns Labels skipped between two shown, or auto.
 */
function getCategoryLabelInterval(
  tickCount: number | null,
  categoryCount: number,
): number | 'auto' {
  if (tickCount === null) {
    return 'auto'
  }
  return Math.max(Math.ceil(categoryCount / tickCount) - 1, 0)
}

/**
 * Creates the line of one axis. Like the gridlines, it follows the axis: a
 * hidden axis hides its line too.
 * @param axis Appearance of the axis.
 * @returns Axis line option of the axis.
 */
function createAxisLineOption(
  axis: AxisAppearance,
): XAxisComponentOption['axisLine'] {
  return {
    lineStyle: createStrokeStyleOption(axis.line),
    show: axis.visible && axis.line.visible,
  }
}

/**
 * Creates the gridlines of one axis. They follow the axis: a hidden axis
 * hides its gridlines too.
 * @param axis Appearance of the axis.
 * @returns Split line option of the axis.
 */
function createSplitLineOption(
  axis: AxisAppearance,
): XAxisComponentOption['splitLine'] {
  return {
    lineStyle: createStrokeStyleOption(axis.gridLines),
    show: axis.visible && axis.gridLines.visible,
  }
}

// ===== FUNCTION ==============================================================
/**
 * Creates both axes of a cartesian chart. An aggregated chart has its
 * categories on X, a chart of points numbers on both axes. Labels, line
 * and gridlines follow their axis: a hidden axis hides them too. The
 * titles are HTML next to the canvas, so the axes have no name.
 * @param params Appearance, categories on X and resolved data.
 * @returns X and Y axis for ECharts.
 */
export function createAxesOptions({
  appearance,
  categories,
  data,
}: CreateAxesOptionsParams): AxesOptions {
  const { xAxis, yAxis } = appearance
  const isCategoryXAxis = data.type.dataMode === 'aggregated'
  return {
    xAxis: {
      axisLabel: {
        ...createTextStyleOption(xAxis.labels.textStyle),
        formatter: createAxisLabelFormatter('x', xAxis.labels, data),
        interval: isCategoryXAxis
          ? getCategoryLabelInterval(xAxis.labels.tickCount, categories.length)
          : undefined,
        rotate: xAxis.labels.rotation,
        show: xAxis.visible && xAxis.labels.visible,
      },
      axisLine: createAxisLineOption(xAxis),
      axisTick: {
        show: xAxis.visible,
      },
      data: isCategoryXAxis ? categories : undefined,
      max: xAxis.range.max ?? undefined,
      min: xAxis.range.min ?? undefined,
      show: xAxis.visible,
      splitLine: createSplitLineOption(xAxis),
      splitNumber: isCategoryXAxis
        ? undefined
        : (xAxis.labels.tickCount ?? undefined),
      type: isCategoryXAxis ? 'category' : 'value',
    },
    yAxis: {
      axisLabel: {
        ...createTextStyleOption(yAxis.labels.textStyle),
        formatter: createAxisLabelFormatter('y', yAxis.labels, data),
        rotate: yAxis.labels.rotation,
        show: yAxis.visible && yAxis.labels.visible,
      },
      axisLine: createAxisLineOption(yAxis),
      axisTick: {
        show: yAxis.visible,
      },
      max: yAxis.range.max ?? undefined,
      min: yAxis.range.min ?? undefined,
      show: yAxis.visible,
      splitLine: createSplitLineOption(yAxis),
      splitNumber: yAxis.labels.tickCount ?? undefined,
      type: 'value',
    },
  }
}
