import { createAxesOptions } from '@/charts/echarts/createAxesOptions'
import { createContinuousColorVisualMap } from '@/charts/echarts/createContinuousColorVisualMap'
import { createEffectOption } from '@/charts/echarts/createEffectOption'
import { createFillOption } from '@/charts/echarts/createFillOption'
import {
  createLabelNumberFormatter,
  createSeriesLabelOption,
} from '@/charts/echarts/createSeriesLabelOption'
import { createBorderOption } from '@/charts/echarts/createStrokeStyleOption'
import {
  getPaletteColor,
  resolveColor,
  resolvePalette,
} from '@/charts/echarts/resolveColor'
import { getColorEncodingMode } from '@/charts/getColorEncodingMode'
import { getColorScaleRange } from '@/charts/getColorScaleRange'
import { getValueLabel } from '@/charts/getEffectiveAggregation'
import { getEffectiveTimeGrain } from '@/charts/getEffectiveTimeGrain'
import { getNumericDomain } from '@/charts/getNumericDomain'
import {
  getRowSelection,
  isRowInSelection,
} from '@/queries/selection/dataSelection'

import type { ScatterSeriesOption } from 'echarts'
import type { ChartAppearanceSpec, ScatterSizeRange } from '@/charts/types'
import type { DataRow, DataValue } from '@/datasets/types'
import type { ChartContent, ChartContentContext } from './chartContentTypes'

// ===== TYPES =================================================================
/** Value of a point dimension as ECharts takes it; booleans become text. */
type ScatterValue = Exclude<DataValue, boolean>

type ScatterData = Array<{
  itemStyle: { opacity: number; shadowColor: string } | undefined
  value: ScatterValue[]
}>

/** Size of a point in pixels: one for all, or one per point by its value. */
type ScatterSymbolSize = number | ((value: ScatterValue[]) => number)

type CreateScatterSeriesParams = {
  appearance: ChartAppearanceSpec
  canGlow: boolean
  data: ScatterData
  itemColor: string | undefined
  name?: string
  symbolSize: ScatterSymbolSize
}

// ===== CONSTANTS =============================================================
/**
 * Most points a scatter chart draws with a glow: every point blurs its own
 * shadow, which slows drawing, hover and brushing.
 */
const MAX_GLOW_POINTS = 500

// ===== HELPER ================================================================
/**
 * Reads the value of one field from a point.
 * @param row Row of the point.
 * @param fieldName Field of the dimension, if the chart encodes one.
 * @returns The value, booleans as "true" or "false"; null without a field.
 */
function getValue(row: DataRow, fieldName?: string): ScatterValue {
  if (!fieldName) {
    return null
  }
  const value = row[fieldName]
  return typeof value === 'boolean' ? String(value) : value
}

/**
 * Sizes points by their size value so that the area, not the diameter,
 * grows with the value: the largest value gets the largest size, smaller
 * values the square root of their share, never below the smallest size.
 * @param maxValue Largest size value of the chart.
 * @param sizeRange Smallest and largest point size in pixels.
 * @returns Size of one point for ECharts; the size value is dimension 2.
 */
function createAreaSymbolSize(
  maxValue: number,
  { max, min }: ScatterSizeRange,
): (value: ScatterValue[]) => number {
  return (value) => {
    const size = value[2]
    if (typeof size !== 'number' || size <= 0 || maxValue <= 0) {
      return min
    }
    return Math.max(min, max * Math.sqrt(size / maxValue))
  }
}

/**
 * Creates one scatter series; with a categorical color, one per category.
 * @param params Appearance, points and color of the series, and whether the
 *   chart is small enough for a glow.
 * @returns Scatter series with fill, border, glow, labels, symbol and size.
 */
function createScatterSeries({
  appearance,
  canGlow,
  data,
  itemColor,
  name,
  symbolSize,
}: CreateScatterSeriesParams): ScatterSeriesOption {
  return {
    data,
    encode: {
      x: 0,
      y: 1,
    },
    itemStyle: {
      ...createFillOption(appearance.scatter.fill, itemColor),
      ...createBorderOption(appearance.scatter.border),
      ...createEffectOption(
        appearance.scatter.effect,
        canGlow ? itemColor : undefined,
      ),
    },
    label: createSeriesLabelOption(
      appearance.dataLabels,
      createLabelNumberFormatter(appearance),
    ),
    labelLayout: { hideOverlap: true },
    name,
    symbol: appearance.scatter.symbol,
    symbolSize,
    type: 'scatter',
  }
}

// ===== FUNCTION ==============================================================
export function createScatterChartContent(
  context: ChartContentContext,
): ChartContent {
  // ===== CONSTANTS ===========================================================
  const { chartType, dataset, points, selection, spec, theme } = context
  const { appearance } = spec
  const { encoding } = spec.data
  const colorFieldName = encoding.color
  const sizeFieldName = encoding.size
  const colorEncodingMode = getColorEncodingMode(
    chartType,
    encoding,
    dataset.fields,
  )
  const colorRange = getColorScaleRange(context)
  const rows = points
  const rowSelection = getRowSelection(rows, selection)
  const canGlow = rows.length <= MAX_GLOW_POINTS
  const sizeDomain = sizeFieldName
    ? getNumericDomain(rows.map((row) => row[sizeFieldName]))
    : null
  const symbolSize = sizeDomain
    ? createAreaSymbolSize(sizeDomain.max, appearance.scatter.sizeRange)
    : appearance.scatter.pointSize
  const data = rows.map((row) => ({
    itemStyle: isRowInSelection(row, rowSelection)
      ? undefined
      : { opacity: theme.style.dimmedOpacity, shadowColor: 'transparent' },
    value: [
      getValue(row, encoding.x),
      getValue(row, encoding.y),
      getValue(row, sizeFieldName),
      getValue(row, colorFieldName),
    ],
  }))

  const categoryFieldName =
    colorEncodingMode === 'categorical' ? (colorFieldName ?? null) : null

  const categoryNames = categoryFieldName
    ? Array.from(
        new Set(
          rows.map((row) => {
            return String(row[categoryFieldName] ?? '(empty)')
          }),
        ),
      )
    : []
  const palette = resolvePalette(appearance.dataColor.palette.colors)

  let series: ScatterSeriesOption[]

  if (categoryFieldName && categoryNames.length > 0) {
    series = categoryNames.map((name, index) => {
      const seriesData = data.filter((_, rowIndex) => {
        const value = rows[rowIndex][categoryFieldName]
        return String(value ?? '(empty)') === name
      })
      return createScatterSeries({
        appearance,
        canGlow,
        data: seriesData,
        itemColor: getPaletteColor(palette, index),
        name,
        symbolSize,
      })
    })
  } else {
    series = [
      createScatterSeries({
        appearance,
        canGlow,
        data,
        itemColor: colorFieldName
          ? undefined
          : resolveColor(appearance.dataColor.color),
        symbolSize,
      }),
    ]
  }

  const { xAxis, yAxis } = createAxesOptions({
    appearance,
    categories: [],
    chartType,
    encoding,
    fields: dataset.fields,
    timeGrain: getEffectiveTimeGrain(spec.data, dataset.fields),
    valueLabel: getValueLabel(spec.data, dataset.fields),
  })

  return {
    legend: categoryNames.map((name, index) => {
      return { color: getPaletteColor(palette, index), name }
    }),
    series,
    visualMap: colorRange
      ? createContinuousColorVisualMap({
          dimension: 3,
          range: colorRange,
          scale: appearance.dataColor.scale,
        })
      : undefined,
    xAxis,
    yAxis,
  }
}
