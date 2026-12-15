import { hasAggregatedColor } from '@/legacy/charts/chartDefinitions'
import { createAxesOptions } from '@/legacy/charts/echarts/createAxesOptions'
import { createContinuousColorVisualMap } from '@/legacy/charts/echarts/createContinuousColorVisualMap'
import {
  getPaletteColor,
  resolveColor,
  resolvePalette,
} from '@/legacy/charts/echarts/resolveColor'
import { getColorEncodingMode } from '@/legacy/charts/getColorEncodingMode'
import { getColorScaleRange } from '@/legacy/charts/getColorScaleRange'
import { getValueLabel } from '@/legacy/charts/getEffectiveAggregation'
import { getEffectiveTimeGrain } from '@/legacy/charts/getEffectiveTimeGrain'
import { createAggregatedSeriesOption } from './createAggregatedSeriesOption'

import type { ChartQueryPoint } from '@/legacy/charts/chartsApi'
import type { ChartContent, ChartContentContext } from './chartContentTypes'
import type { AggregatedSeriesData } from './createAggregatedSeriesOption'

// ===== HELPERS ===============================================================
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
export function createAggregatedChartContent(
  context: ChartContentContext,
): ChartContent {
  const {
    chartType,
    dataset,
    highlightResult,
    queryResult,
    selection,
    spec,
    theme,
  } = context
  if (chartType !== 'bar' && chartType !== 'line') {
    throw new Error(`Unsupported aggregated chart type: ${chartType}`)
  }

  const { appearance } = spec
  const { encoding } = spec.data
  const points = queryResult?.points ?? []
  const highlightPoints = selection ? (highlightResult?.points ?? []) : null
  const categories = Array.from(new Set(points.map((point) => point.x ?? '')))
  const colorEncodingMode = getColorEncodingMode(
    chartType,
    encoding,
    dataset.fields,
  )
  const hasColorValue =
    hasAggregatedColor(chartType, encoding) &&
    colorEncodingMode === 'continuous'
  const palette = resolvePalette(appearance.dataColor.palette.colors)
  const seriesNames = encoding.series
    ? Array.from(new Set(points.map((point) => point.series)))
    : [null]

  /**
   * Color of one series: the chart color, a palette color, or none for a
   * continuous color, which the visual map sets.
   * @param index Position of the series.
   * @returns Color for ECharts.
   */
  function getSeriesColor(index: number): string | undefined {
    if (colorEncodingMode === 'constant') {
      return resolveColor(appearance.dataColor.color)
    }
    if (colorEncodingMode === 'categorical') {
      return getPaletteColor(palette, index)
    }
    return undefined
  }

  const baseSeries = seriesNames.map((name, index) => {
    return createAggregatedSeriesOption({
      appearance,
      chartType,
      color: getSeriesColor(index),
      data: createSeriesData(points, categories, name, hasColorValue),
      hasColorValue,
      isHighlight: false,
      name,
      opacity: highlightPoints ? theme.style.dimmedOpacity : undefined,
      xAxisIndex: 0,
    })
  })

  const highlightSeries = highlightPoints
    ? seriesNames.map((name, index) => {
        return createAggregatedSeriesOption({
          appearance,
          chartType,
          color: getSeriesColor(index),
          data: createSeriesData(
            highlightPoints,
            categories,
            name,
            hasColorValue,
          ),
          hasColorValue,
          isHighlight: true,
          name,
          opacity: undefined,
          xAxisIndex: 1,
        })
      })
    : []

  const colorRange = getColorScaleRange(context)
  const colorVisualMap = colorRange
    ? createContinuousColorVisualMap({
        dimension: 2,
        range: colorRange,
        scale: appearance.dataColor.scale,
      })
    : null

  const { xAxis, yAxis } = createAxesOptions({
    appearance,
    categories,
    chartType,
    encoding,
    fields: dataset.fields,
    timeGrain: getEffectiveTimeGrain(spec.data, dataset.fields),
    valueLabel: getValueLabel(spec.data, dataset.fields),
  })

  return {
    legend:
      colorEncodingMode === 'categorical'
        ? seriesNames.flatMap((name, index) => {
            return name === null
              ? []
              : [{ color: getPaletteColor(palette, index), name }]
          })
        : [],
    series: [...baseSeries, ...highlightSeries],
    visualMap: colorVisualMap ? [colorVisualMap] : undefined,
    xAxis: highlightPoints
      ? [xAxis, { data: categories, show: false, type: 'category' }]
      : xAxis,
    yAxis,
  }
}
