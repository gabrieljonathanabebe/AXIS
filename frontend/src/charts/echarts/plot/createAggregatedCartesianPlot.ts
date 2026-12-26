import { getColorScaleRange } from '@/charts/appearance/colorScale/getColorScaleRange'
import { createAxesOptions } from '@/charts/echarts/createAxesOptions'
import { createColor, getPaletteColor } from '@/charts/echarts/createColor'
import { createContinuousColorVisualMap } from '@/charts/echarts/createContinuousColorVisualMap'
import { createAggregatedSeriesOption } from './createAggregatedSeriesOption'

import type { ChartQueryPoint } from '@/shared/api/schema'
import type {
  AggregatedSeriesData,
  AggregatedSeriesOption,
} from './createAggregatedSeriesOption'
import type { PlotInput, PlotOption } from './plotTypes'

// ===== HELPERS ===============================================================
/**
 * Lines up the points of one series with the categories on X; a category
 * the series lacks stays empty.
 * @param points Points of the query, of every series.
 * @param categories Categories on X, in their order.
 * @param name Series to pick, or null for the only one.
 * @param hasColorValue Whether each point also carries its color value.
 * @returns One value, or [category, value, color], per category.
 */
function createSeriesData(
  points: ChartQueryPoint[],
  categories: string[],
  name: string | null,
  hasColorValue: boolean,
): AggregatedSeriesData {
  const pointsByCategory = new Map(
    points
      .filter((point) => point.series === name)
      .map((point) => [point.x ?? '', point]),
  )
  return categories.map((category) => {
    const point = pointsByCategory.get(category)
    if (!point) {
      return null
    }
    return hasColorValue
      ? [category, point.value, point.color_value]
      : point.value
  })
}

// ===== FUNCTION ==============================================================
/**
 * Builds the plot of an aggregated chart with axes: one bar or line series
 * per color category, or one for all. With a selection, the base series
 * dim and highlight series on a second, hidden X axis draw the selected
 * part over them.
 * @param input Resolved data and appearance, results, selection, style.
 * @returns Series, axes, color scale and legend entries.
 */
export function createAggregatedCartesianPlot(input: PlotInput): PlotOption {
  // ===== CONSTANTS ===========================================================
  const { appearance, data, result, selection, style } = input
  const { color } = appearance.marks
  const points = result.result?.points ?? []
  const highlightPoints = selection ? (result.highlight?.points ?? []) : null
  const categories = Array.from(new Set(points.map((point) => point.x ?? '')))
  const hasColorValue = data.colorMode === 'continuous'
  const palette = color.palette ?? style.palette
  const seriesNames =
    data.colorMode === 'categorical'
      ? Array.from(new Set(points.map((point) => point.series)))
      : [null]

  /**
   * Color of one series: the single color, a palette color, or none for a
   * continuous color, which the visual map sets.
   * @param index Position of the series.
   * @returns Color for ECharts.
   */
  function getSeriesColor(index: number): string | undefined {
    if (data.colorMode === 'constant') {
      return createColor(color.single)
    }
    if (data.colorMode === 'categorical') {
      return getPaletteColor(palette, index)
    }
    return undefined
  }

  /**
   * Builds the series of all names from one set of points.
   * @param seriesPoints Points of the base or of the highlight query.
   * @param isHighlight Whether the series draw the selected part.
   * @returns One series per name.
   */
  function createSeries(
    seriesPoints: ChartQueryPoint[],
    isHighlight: boolean,
  ): AggregatedSeriesOption[] {
    return seriesNames.map((name, index) => {
      return createAggregatedSeriesOption({
        appearance,
        color: getSeriesColor(index),
        data: createSeriesData(seriesPoints, categories, name, hasColorValue),
        hasColorValue,
        isHighlight,
        mark: data.type.mark,
        name,
        opacity:
          highlightPoints && !isHighlight ? style.dimmedOpacity : undefined,
        xAxisIndex: isHighlight ? 1 : 0,
      })
    })
  }

  const colorRange = getColorScaleRange({ data, result, scale: color.scale })
  const { xAxis, yAxis } = createAxesOptions({ appearance, categories, data })

  // ===== RETURN ==============================================================
  return {
    legend:
      data.colorMode === 'categorical'
        ? seriesNames.flatMap((name, index) => {
            return name === null
              ? []
              : [{ color: getPaletteColor(palette, index), name }]
          })
        : [],
    series: [
      ...createSeries(points, false),
      ...(highlightPoints ? createSeries(highlightPoints, true) : []),
    ],
    visualMap: colorRange
      ? [
          createContinuousColorVisualMap({
            dimension: 2,
            range: colorRange,
            scale: color.scale,
          }),
        ]
      : undefined,
    xAxis: highlightPoints
      ? [xAxis, { data: categories, show: false, type: 'category' }]
      : xAxis,
    yAxis,
  }
}
