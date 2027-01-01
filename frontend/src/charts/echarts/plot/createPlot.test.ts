import { describe, expect, it } from 'vitest'

import { resolveChartAppearance } from '@/charts/appearance/resolveChartAppearance'
import {
  DEFAULT_CHART_APPEARANCE,
  DEFAULT_CHART_DATA,
} from '@/charts/chartDefinition'
import { resolveChartData } from '@/charts/data/resolveChartData'
import { resolveStyle } from '@/style/resolveStyle'
import { GRAPHITE } from '@/style/styleRecipes'
import { createPlot } from './createPlot'

import type { LineSeriesOption, PieSeriesOption } from 'echarts'
import type { DataLabels } from '@/charts/appearance/marks/dataLabels'
import type { ChartEncoding, ChartType } from '@/charts/chartTypeDefinitions'
import type { DataField } from '@/datasets/types'
import type { DataSelection } from '@/queries/selection/dataSelection'
import type { PlotInput } from './plotTypes'

// ===== EXAMPLES ==============================================================
const style = resolveStyle(GRAPHITE)

const fields: DataField[] = [
  {
    name: 'country',
    native_grain: null,
    physical_type: 'string',
    semantic_role: 'dimension',
  },
  {
    name: 'profit',
    native_grain: null,
    physical_type: 'integer',
    semantic_role: 'measure',
  },
  {
    name: 'revenue',
    native_grain: null,
    physical_type: 'integer',
    semantic_role: 'measure',
  },
]

const selection: DataSelection = {
  filters: [{ field: 'country', kind: 'values', values: ['US'] }],
  sourceVisualId: 'source',
}

// ===== HELPERS ===============================================================
/**
 * Input of a chart whose data holds one country and one row without a
 * country, as rows and as aggregated points.
 * @param type Type of the chart.
 * @param encoding Fields on the encodings of the chart.
 * @param labels Changes to the data labels, e.g. shown outside.
 * @returns Everything the plot of the chart is built from.
 */
function createInput(
  type: ChartType,
  encoding: ChartEncoding,
  labels: Partial<DataLabels> = {},
): PlotInput {
  const data = resolveChartData(
    { data: { ...DEFAULT_CHART_DATA, encoding }, type },
    fields,
  )
  const { marks } = DEFAULT_CHART_APPEARANCE
  const appearance = {
    ...DEFAULT_CHART_APPEARANCE,
    marks: { ...marks, labels: { ...marks.labels, ...labels } },
  }
  return {
    appearance: resolveChartAppearance({ appearance }, data, style),
    data,
    result: {
      error: null,
      highlight: null,
      isLoading: false,
      points: {
        rows: [
          { country: 'US', profit: 2, revenue: 1 },
          { country: null, profit: 4, revenue: 3 },
        ],
        total_count: 2,
      },
      result: {
        points: [
          { color_value: null, series: null, value: 10, x: 'US' },
          { color_value: null, series: null, value: 5, x: null },
        ],
      },
    },
    selection: null,
    style,
  }
}

/**
 * The pie series of a round chart.
 * @param input Input of a pie or donut chart.
 * @returns Its only series.
 */
function getPieSeries(input: PlotInput): PieSeriesOption {
  const [series] = [createPlot(input).series].flat()
  return series as PieSeriesOption
}

/**
 * Sizes of the points of a line chart with a selection, first of the whole
 * line, then of the selected part; 0 hides them.
 * @param count Number of values on the whole line.
 * @param selectedCount How many of them are selected.
 * @param points Points setting of the line; null is Auto.
 * @returns One size per line.
 */
function getPointSizes(
  count: number,
  selectedCount: number,
  points: boolean | null,
): unknown[] {
  const input = createInput('line', { x: 'country', y: 'revenue' })
  const { marks } = input.appearance
  const values = Array.from({ length: count }, (_, index) => {
    return { color_value: null, series: null, value: index, x: `${index}` }
  })
  const { series } = createPlot({
    ...input,
    appearance: {
      ...input.appearance,
      marks: { ...marks, lineShape: { ...marks.lineShape, points } },
    },
    result: {
      ...input.result,
      highlight: { points: values.slice(0, selectedCount) },
      result: { points: values },
    },
    selection,
  })
  return [series].flat().map((line) => (line as LineSeriesOption).symbolSize)
}

// ===== TESTS =================================================================
describe('createPlot, label of a missing category (#32)', () => {
  it.each(['bar', 'line'] as const)(
    'shows an empty label on the X axis of a %s chart',
    (type) => {
      const input = createInput(type, { x: 'country', y: 'revenue' })
      expect(createPlot(input).xAxis).toMatchObject({ data: ['US', ''] })
    },
  )

  it.each(['pie', 'donut'] as const)(
    'shows "No category" in the legend of a %s chart',
    (type) => {
      const input = createInput(type, { x: 'country', y: 'revenue' })
      const names = createPlot(input).legend.map(({ name }) => name)
      expect(names).toEqual(['US', 'No category'])
    },
  )

  it('shows "(empty)" in the legend of a scatter chart', () => {
    const input = createInput('scatter', {
      color: 'country',
      x: 'revenue',
      y: 'profit',
    })
    const names = createPlot(input).legend.map(({ name }) => name)
    expect(names).toEqual(['US', '(empty)'])
  })
})

describe('createPlot, points on the line of a selection (#146)', () => {
  it.each([
    ['shows them on a short line', 30, 10, null, [6, 6]],
    ['hides them on a long line', 31, 10, null, [0, 0]],
    ['hides them when they are off', 30, 10, false, [0, 0]],
    ['shows them when they are on', 31, 10, true, [6, 6]],
    ['keeps the point of a single value', 31, 1, null, [0, 6]],
  ] as const)('%s', (_, count, selectedCount, points, sizes) => {
    expect(getPointSizes(count, selectedCount, points)).toEqual(sizes)
  })
})

describe('createPlot, labels outside a pie', () => {
  const encoding = { x: 'country', y: 'revenue' }
  const outside = { placement: 'right', visible: true } as const

  it('keeps room for the labels and lines them up along their lines', () => {
    const series = getPieSeries(createInput('pie', encoding, outside))
    expect(series).toMatchObject({ left: 39, right: 39 })
    expect(series.label).toMatchObject({
      alignTo: 'labelLine',
      bleedMargin: -39,
      position: 'outer',
    })
    expect(series.labelLayout).toEqual({ hideOverlap: true })
    expect(series.labelLine).toEqual({ length: 6, length2: 6 })
    expect(series.minShowLabelAngle).toBe(6)
  })

  it('hides the labels and their room on a narrow canvas', () => {
    const [narrow, wide] =
      createPlot(createInput('pie', encoding, outside)).media ?? []
    expect(narrow).toMatchObject({
      option: { series: [{ label: { show: false }, left: 0, right: 0 }] },
      query: { maxWidth: 178 },
    })
    expect(wide).toMatchObject({
      option: { series: [{ label: { show: true }, left: 39, right: 39 }] },
    })
  })

  it.each([
    ['inside', { placement: 'inside', visible: true }],
    ['hidden', { visible: false }],
  ] as const)('keeps no room with labels %s', (_, labels) => {
    const input = createInput('pie', encoding, labels)
    expect(getPieSeries(input)).toMatchObject({
      label: { position: 'inside' },
      left: 0,
      right: 0,
    })
    expect(createPlot(input).media).toBeUndefined()
  })
})
