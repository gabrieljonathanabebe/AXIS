import { createEffectOption } from '@/charts/echarts/createEffectOption'
import { createFillOption } from '@/charts/echarts/createFillOption'
import {
  createLabelNumberFormatter,
  createSeriesLabelOption,
} from '@/charts/echarts/createSeriesLabelOption'
import {
  createBorderOption,
  createStrokeStyleOption,
} from '@/charts/echarts/createStrokeStyleOption'
import { HIGHLIGHT_SERIES_PREFIX } from './selectionStyle'

import type { BarSeriesOption, LineSeriesOption } from 'echarts'
import type { ChartAppearance } from '@/charts/chartDefinition'
import type { ChartMark } from '@/charts/chartTypeDefinitions'

// ===== TYPES =================================================================
export type AggregatedSeriesData = Array<
  number | null | [string, number | null, number | null]
>

type CreateAggregatedSeriesOptionParams = {
  appearance: ChartAppearance
  color: string | undefined
  data: AggregatedSeriesData
  hasColorValue: boolean
  isHighlight: boolean
  mark: ChartMark
  name: string | null
  opacity: number | undefined
  xAxisIndex: number
}

export type AggregatedSeriesOption = BarSeriesOption | LineSeriesOption

// ===== CONSTANTS =============================================================
/** Above this many points, line symbols merge into a bead chain. */
const MAX_LINE_SYMBOLS = 30

/**
 * Size of visible line points, the ECharts default. Set explicitly because
 * `symbolSize: undefined` would replace the default and hide the points.
 */
const LINE_SYMBOL_SIZE = 6

// ===== HELPERS ===============================================================
/**
 * Tells whether a line shows its points: always, never, or on Auto only
 * up to `MAX_LINE_SYMBOLS`.
 * @param points Points setting of the line; null is Auto.
 * @param count Number of data points of the series.
 * @returns True when ECharts draws the symbols.
 */
function showsLinePoints(points: boolean | null, count: number): boolean {
  return points ?? count <= MAX_LINE_SYMBOLS
}

/**
 * Tells whether a series holds a single value, e.g. one selected month.
 * There is no line to it then, only its point can show it.
 * @param data Data of the series, null where it has no value.
 * @returns True for exactly one value.
 */
function hasSingleValue(data: AggregatedSeriesData): boolean {
  const values = data.map((item) => (Array.isArray(item) ? item[1] : item))
  return values.filter((value) => value !== null).length === 1
}

// ===== FUNCTION ==============================================================
/**
 * Builds one bar or line series of an aggregated chart. Base series that a
 * selection dims get no glow and no labels, so the highlighted part stands
 * out.
 * @param params Appearance, mark, color, data and selection state of the
 * series.
 * @returns Series option for ECharts.
 */
export function createAggregatedSeriesOption({
  appearance,
  color,
  data,
  hasColorValue,
  isHighlight,
  mark,
  name,
  opacity,
  xAxisIndex,
}: CreateAggregatedSeriesOptionParams): AggregatedSeriesOption {
  // ===== CONSTANTS ===========================================================
  const { marks } = appearance
  const label = {
    ...createSeriesLabelOption(
      marks.labels,
      createLabelNumberFormatter(appearance),
    ),
    show: opacity === undefined && marks.labels.visible,
  }
  const id = isHighlight ? `${HIGHLIGHT_SERIES_PREFIX}${name ?? ''}` : undefined
  const glowColor = opacity === undefined ? color : undefined

  // ===== RETURN ==============================================================
  if (mark === 'line') {
    const showsPoints =
      showsLinePoints(marks.lineShape.points, data.length) ||
      (isHighlight && hasSingleValue(data))
    return {
      areaStyle: marks.area.visible
        ? { ...createFillOption(marks.area, color), opacity: opacity ?? 1 }
        : undefined,
      connectNulls: isHighlight,
      data,
      id,
      itemStyle: { color, opacity },
      label,
      labelLayout: { hideOverlap: true },
      lineStyle: {
        ...createStrokeStyleOption(marks.line, color),
        ...createEffectOption(marks.effect, glowColor),
        opacity: opacity ?? 1,
      },
      name: name ?? undefined,
      showSymbol: showsPoints || label.show,
      smooth: marks.lineShape.curve === 'smooth',
      symbolSize: showsPoints ? LINE_SYMBOL_SIZE : 0,
      type: 'line',
      xAxisIndex,
    }
  }
  return {
    barWidth: marks.barShape.width,
    data,
    dimensions: hasColorValue ? ['category', 'value', 'colorValue'] : undefined,
    encode: hasColorValue
      ? {
          x: 'category',
          y: 'value',
        }
      : undefined,
    id,
    itemStyle: {
      ...createFillOption(marks.fill, color),
      ...createBorderOption(marks.border),
      ...createEffectOption(marks.effect, glowColor),
      borderRadius: marks.barShape.borderRadius,
      opacity: opacity ?? 1,
    },
    label,
    name: name ?? undefined,
    type: 'bar',
    xAxisIndex,
  }
}
