import { getColorScaleRange } from '@/charts/appearance/colorScale/getColorScaleRange'
import { createAxesOptions } from '@/charts/echarts/createAxesOptions'
import { createColor, getPaletteColor } from '@/charts/echarts/createColor'
import { createContinuousColorVisualMap } from '@/charts/echarts/createContinuousColorVisualMap'
import { createEffectOption } from '@/charts/echarts/createEffectOption'
import { createFillOption } from '@/charts/echarts/createFillOption'
import {
  createLabelNumberFormatter,
  createSeriesLabelOption,
} from '@/charts/echarts/createSeriesLabelOption'
import { createBorderOption } from '@/charts/echarts/createStrokeStyleOption'
import { getNumericDomain } from '@/charts/getNumericDomain'
import {
  getRowSelection,
  isRowInSelection,
} from '@/queries/selection/dataSelection'

import type { ScatterSeriesOption } from 'echarts'
import type { PointShape } from '@/charts/appearance/marks/pointShape'
import type { ChartAppearance } from '@/charts/chartDefinition'
import type { DataRow, DataValue } from '@/datasets/types'
import type { PlotInput, PlotOption } from './plotTypes'

// ===== TYPES =================================================================
/** Value of a point dimension as ECharts takes it; booleans become text. */
type PointValue = Exclude<DataValue, boolean>

/** Points of a series, each dimmed on its own while it is not selected. */
type PointsData = Array<{
  itemStyle: { opacity: number; shadowColor: string } | undefined
  value: PointValue[]
}>

/** Size of a point in pixels: one for all, or one per point by its value. */
type PointSymbolSize = number | ((value: PointValue[]) => number)

type CreatePointsSeriesParams = {
  appearance: ChartAppearance
  canGlow: boolean
  data: PointsData
  itemColor: string | undefined
  name?: string
  symbolSize: PointSymbolSize
}

// ===== CONSTANTS =============================================================
/**
 * Most points a chart draws with a glow: every point blurs its own
 * shadow, which slows drawing, hover and brushing.
 */
const MAX_GLOW_POINTS = 500

/** Name of a category whose value is empty. */
const EMPTY_CATEGORY = '(empty)'

// ===== HELPERS ===============================================================
/**
 * Reads the value of one field from a point.
 * @param row Row of the point.
 * @param fieldName Field of the dimension, if the chart encodes one.
 * @returns The value, booleans as "true" or "false"; null without a field.
 */
function getValue(row: DataRow, fieldName?: string): PointValue {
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
  { max, min }: PointShape['sizeRange'],
): (value: PointValue[]) => number {
  return (value) => {
    const size = value[2]
    if (typeof size !== 'number' || size <= 0 || maxValue <= 0) {
      return min
    }
    return Math.max(min, max * Math.sqrt(size / maxValue))
  }
}

/**
 * Creates one series of points; with a categorical color, one per
 * category.
 * @param params Appearance, points and color of the series, and whether
 *   the chart is small enough for a glow.
 * @returns Scatter series with fill, border, glow, labels, symbol and size.
 */
function createPointsSeries({
  appearance,
  canGlow,
  data,
  itemColor,
  name,
  symbolSize,
}: CreatePointsSeriesParams): ScatterSeriesOption {
  const { marks } = appearance
  return {
    data,
    encode: {
      x: 0,
      y: 1,
    },
    itemStyle: {
      ...createFillOption(marks.fill, itemColor),
      ...createBorderOption(marks.border),
      ...createEffectOption(marks.effect, canGlow ? itemColor : undefined),
    },
    label: createSeriesLabelOption(
      marks.labels,
      createLabelNumberFormatter(appearance),
    ),
    labelLayout: { hideOverlap: true },
    name,
    symbol: marks.pointShape.symbol,
    symbolSize,
    type: 'scatter',
  }
}

// ===== FUNCTION ==============================================================
/**
 * Builds the plot of a chart of points: one row is one point, X and Y are
 * numbers. A size field scales the points, a color field colors them by
 * category or along the scale; points outside the selection dim.
 * @param input Resolved data and appearance, results, selection, style.
 * @returns Series, axes, color scale and legend entries.
 */
export function createPointsCartesianPlot(input: PlotInput): PlotOption {
  // ===== CONSTANTS ===========================================================
  const { appearance, data, result, selection, style } = input
  const { color, pointShape } = appearance.marks
  const { fields } = data
  const rows = result.points?.rows ?? []
  const rowSelection = getRowSelection(rows, selection)
  const canGlow = rows.length <= MAX_GLOW_POINTS
  const sizeFieldName = fields.size?.name
  const colorFieldName = fields.color?.name
  const sizeDomain = sizeFieldName
    ? getNumericDomain(rows.map((row) => row[sizeFieldName]))
    : null
  const symbolSize = sizeDomain
    ? createAreaSymbolSize(sizeDomain.max, pointShape.sizeRange)
    : pointShape.size
  const pointsData: PointsData = rows.map((row) => ({
    itemStyle: isRowInSelection(row, rowSelection)
      ? undefined
      : { opacity: style.dimmedOpacity, shadowColor: 'transparent' },
    value: [
      getValue(row, fields.x?.name),
      getValue(row, fields.y?.name),
      getValue(row, sizeFieldName),
      getValue(row, colorFieldName),
    ],
  }))
  const categoryFieldName =
    data.colorMode === 'categorical' ? colorFieldName : undefined
  const categoryNames = categoryFieldName
    ? Array.from(
        new Set(
          rows.map((row) => String(row[categoryFieldName] ?? EMPTY_CATEGORY)),
        ),
      )
    : []
  const palette = color.palette ?? style.palette
  const colorRange = getColorScaleRange({ data, result, scale: color.scale })
  const { xAxis, yAxis } = createAxesOptions({
    appearance,
    categories: [],
    data,
  })

  /**
   * Series of the chart: one per category, else one for all points in
   * the single color or, along a scale, without a color of its own.
   * @returns The scatter series.
   */
  function createSeries(): ScatterSeriesOption[] {
    if (!categoryFieldName || categoryNames.length === 0) {
      return [
        createPointsSeries({
          appearance,
          canGlow,
          data: pointsData,
          itemColor:
            data.colorMode === 'constant'
              ? createColor(color.single)
              : undefined,
          symbolSize,
        }),
      ]
    }
    return categoryNames.map((name, index) => {
      const seriesData = pointsData.filter((_, rowIndex) => {
        const value = rows[rowIndex][categoryFieldName]
        return String(value ?? EMPTY_CATEGORY) === name
      })
      return createPointsSeries({
        appearance,
        canGlow,
        data: seriesData,
        itemColor: getPaletteColor(palette, index),
        name,
        symbolSize,
      })
    })
  }

  // ===== RETURN ==============================================================
  return {
    legend: categoryNames.map((name, index) => {
      return { color: getPaletteColor(palette, index), name }
    }),
    series: createSeries(),
    visualMap: colorRange
      ? createContinuousColorVisualMap({
          dimension: 3,
          range: colorRange,
          scale: color.scale,
        })
      : undefined,
    xAxis,
    yAxis,
  }
}
