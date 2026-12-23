import { describe, expect, it } from 'vitest'

import { DEFAULT_CHART_DATA } from '@/charts/chartDefinition'
import {
  createChartQuery,
  createHighlightQuery,
  createPointsQuery,
} from './createChartQuery'
import { resolveChartData } from './resolveChartData'

import type { ChartData } from '@/charts/chartDefinition'
import type { ChartEncoding, ChartType } from '@/charts/chartTypeDefinitions'
import type { DataField } from '@/datasets/types'
import type { DataSelection } from '@/queries/selection/dataSelection'
import type { ChartQueryResult } from '@/shared/api/schema'
import type { ResolvedChartData } from './resolveChartData'

// ===== EXAMPLES ==============================================================
const fields: DataField[] = [
  {
    name: 'country',
    native_grain: null,
    physical_type: 'string',
    semantic_role: 'dimension',
  },
  {
    name: 'segment',
    native_grain: null,
    physical_type: 'string',
    semantic_role: 'dimension',
  },
  {
    name: 'order_date',
    native_grain: 'month',
    physical_type: 'date',
    semantic_role: 'temporal',
  },
  {
    name: 'revenue',
    native_grain: null,
    physical_type: 'float',
    semantic_role: 'measure',
  },
  {
    name: 'profit',
    native_grain: null,
    physical_type: 'float',
    semantic_role: 'measure',
  },
]

const selection: DataSelection = {
  sourceVisualId: 'other-chart',
  filters: [{ kind: 'values', field: 'segment', values: ['Hardware'] }],
}

/** Result with two series per country, largest country first. */
const result: ChartQueryResult = {
  points: [
    { color_value: null, series: 'A', value: 30, x: 'US' },
    { color_value: null, series: 'B', value: 20, x: 'US' },
    { color_value: null, series: 'A', value: 25, x: null },
  ],
}

/**
 * Resolves a chart from the default data with the given fields and changes.
 * @param type Type of the chart.
 * @param encoding Field names by encoding.
 * @param patch Other data that differs from the default.
 * @returns The resolved data the queries read.
 */
function resolve(
  type: ChartType,
  encoding: ChartEncoding,
  patch: Partial<ChartData> = {},
): ResolvedChartData {
  const data = { ...DEFAULT_CHART_DATA, encoding, ...patch }
  return resolveChartData({ type, data }, fields)
}

// ===== TESTS =================================================================
describe('createChartQuery', () => {
  it('sends categories on Color as series', () => {
    const query = createChartQuery(
      resolve('bar', { x: 'country', y: 'revenue', color: 'segment' }),
    )
    expect(query).toMatchObject({
      color: null,
      color_aggregation: null,
      series: 'segment',
    })
  })

  it('sends a measure on Color with its aggregation', () => {
    const query = createChartQuery(
      resolve('bar', { x: 'country', y: 'revenue', color: 'profit' }),
    )
    expect(query).toMatchObject({
      color: 'profit',
      color_aggregation: 'mean',
      series: null,
    })
  })

  it('sends the limit under the key of the backend', () => {
    const data = resolve(
      'bar',
      { x: 'country', y: 'revenue' },
      { limit: { from: 'top', count: 2 } },
    )
    expect(createChartQuery(data)?.limit).toEqual({ kind: 'top', count: 2 })
  })

  it('has no chart query for points', () => {
    const data = resolve('scatter', { x: 'revenue', y: 'profit' })
    expect(createChartQuery(data)).toBeNull()
  })
})

describe('createPointsQuery', () => {
  it('loads the chart fields, all categories and the selected fields', () => {
    const data = resolve('scatter', { x: 'revenue', y: 'profit' })
    expect(createPointsQuery(data, fields, selection)).toEqual({
      fields: ['revenue', 'profit', 'country', 'segment', 'order_date'],
    })
  })

  it('has no points query for aggregated charts', () => {
    const data = resolve('bar', { x: 'country', y: 'revenue' })
    expect(createPointsQuery(data, fields, selection)).toBeNull()
  })
})

describe('createHighlightQuery', () => {
  const byCountry = resolve(
    'bar',
    { x: 'country', y: 'revenue' },
    { limit: { from: 'top', count: 2 } },
  )

  it('takes the categories of the base result instead of sort and limit', () => {
    expect(createHighlightQuery(byCountry, selection, result)).toEqual({
      ...createChartQuery(byCountry),
      categories: ['US', null],
      filters: [{ kind: 'values', field: 'segment', values: ['Hardware'] }],
      limit: null,
      sort: null,
    })
  })

  it('waits for the base result with categories on X', () => {
    expect(createHighlightQuery(byCountry, selection, null)).toBeNull()
  })

  it('keeps a date on X without waiting for the base result', () => {
    const data = resolve('line', { x: 'order_date', y: 'revenue' })
    const highlight = createHighlightQuery(data, selection, null)
    expect(highlight?.categories).toBeNull()
    expect(highlight?.filters).toHaveLength(1)
  })

  it('has no highlight without a selection', () => {
    expect(createHighlightQuery(byCountry, null, result)).toBeNull()
  })
})
