import { describe, expect, it } from 'vitest'

import { DEFAULT_CHART_DATA } from '@/charts/chartDefinition'
import { getValueLabel, resolveChartData } from './resolveChartData'

import type { ChartData } from '@/charts/chartDefinition'
import type { ChartEncoding, ChartType } from '@/charts/chartTypeDefinitions'
import type { DataField } from '@/datasets/types'

// ===== EXAMPLES ==============================================================
const fields: DataField[] = [
  {
    name: 'order_date',
    native_grain: 'month',
    physical_type: 'date',
    semantic_role: 'temporal',
  },
  {
    name: 'created_at',
    native_grain: null,
    physical_type: 'datetime',
    semantic_role: 'temporal',
  },
  {
    name: 'period',
    native_grain: null,
    physical_type: 'string',
    semantic_role: 'temporal',
  },
  {
    name: 'start_year',
    native_grain: 'year',
    physical_type: 'date',
    semantic_role: 'dimension',
  },
  {
    name: 'country',
    native_grain: null,
    physical_type: 'string',
    semantic_role: 'dimension',
  },
  {
    name: 'is_result',
    native_grain: null,
    physical_type: 'boolean',
    semantic_role: 'dimension',
  },
  {
    name: 'year',
    native_grain: null,
    physical_type: 'integer',
    semantic_role: 'dimension',
  },
  {
    name: 'revenue',
    native_grain: null,
    physical_type: 'float',
    semantic_role: 'measure',
  },
]

/**
 * Builds a chart from the default data with the given fields and changes.
 * @param type Type of the chart.
 * @param encoding Field names by encoding.
 * @param patch Other data that differs from the default.
 * @returns Type and data, as `resolveChartData` reads them.
 */
function createChart(
  type: ChartType,
  encoding: ChartEncoding,
  patch: Partial<ChartData> = {},
): { type: ChartType; data: ChartData } {
  return { type, data: { ...DEFAULT_CHART_DATA, encoding, ...patch } }
}

// ===== TESTS =================================================================
describe('resolveChartData: fields', () => {
  it('leaves out a field the type has no slot for', () => {
    const chart = createChart('pie', { x: 'country', color: 'year' })
    expect(resolveChartData(chart, fields).fields.color).toBeUndefined()
  })

  it('lists the required slots without a field', () => {
    const chart = createChart('bar', { y: 'revenue' })
    const { missing } = resolveChartData(chart, fields)
    expect(missing.map(({ key }) => key)).toEqual(['x'])
  })
})

describe('resolveChartData: aggregation', () => {
  it('keeps the chosen aggregation for a measure', () => {
    const chart = createChart(
      'bar',
      { x: 'country', y: 'revenue' },
      { aggregation: 'mean' },
    )
    expect(resolveChartData(chart, fields).aggregation).toBe('mean')
  })

  it('counts a dimension on Y', () => {
    const chart = createChart('bar', { x: 'year', y: 'country' })
    const data = resolveChartData(chart, fields)
    expect(data.aggregation).toBe('count')
    expect(data.aggregations).toEqual(['count'])
  })

  it('counts the rows per X without Y', () => {
    const data = resolveChartData(createChart('bar', { x: 'country' }), fields)
    expect(data.valueField?.name).toBe('country')
    expect(data.aggregation).toBe('count')
  })

  it('has no aggregation for points', () => {
    const chart = createChart('scatter', { x: 'revenue', y: 'year' })
    const data = resolveChartData(chart, fields)
    expect(data.aggregation).toBeNull()
    expect(data.aggregations).toEqual([])
  })
})

describe('resolveChartData: time grain', () => {
  it.each([
    ['takes the native grain of a date field', 'order_date', 'month'],
    ['falls back to days without a native grain', 'created_at', 'day'],
    ['keeps the grain of a date with another role', 'start_year', 'year'],
    ['has no grain for text with the temporal role', 'period', null],
  ])('%s', (_name, x, expected) => {
    const data = resolveChartData(createChart('line', { x }), fields)
    expect(data.timeGrain).toBe(expected)
  })

  it('prefers the chosen grain', () => {
    const chart = createChart(
      'line',
      { x: 'order_date' },
      { timeGrain: 'quarter' },
    )
    expect(resolveChartData(chart, fields).timeGrain).toBe('quarter')
  })

  it('has no grain for points', () => {
    const chart = createChart('scatter', { x: 'order_date', y: 'revenue' })
    expect(resolveChartData(chart, fields).timeGrain).toBeNull()
  })
})

describe('resolveChartData: order', () => {
  const limit = { from: 'top', count: 5 } as const

  it.each(['country', 'is_result'])('orders %s on X', (x) => {
    const data = resolveChartData(createChart('bar', { x }, { limit }), fields)
    expect(data.order).toEqual({ sort: DEFAULT_CHART_DATA.sort, limit })
  })

  it.each(['order_date', 'year'])('has no order for %s on X', (x) => {
    expect(resolveChartData(createChart('bar', { x }), fields).order).toBeNull()
  })

  it('has no order for points', () => {
    const chart = createChart('scatter', { x: 'country', y: 'revenue' })
    expect(resolveChartData(chart, fields).order).toBeNull()
  })
})

describe('resolveChartData: color', () => {
  it.each([
    ['bar', undefined, 'constant'],
    ['bar', 'country', 'categorical'],
    ['bar', 'revenue', 'continuous'],
    ['bar', 'order_date', 'categorical'],
    ['scatter', 'order_date', 'continuous'],
    ['pie', undefined, 'categorical'],
  ] as const)('colors %s with %s as %s', (type, color, expected) => {
    const chart = createChart(type, { x: 'country', y: 'revenue', color })
    expect(resolveChartData(chart, fields).colorMode).toBe(expected)
  })

  it('aggregates a measure on Color', () => {
    const chart = createChart('bar', { x: 'country', color: 'revenue' })
    const data = resolveChartData(chart, fields)
    expect(data.colorAggregation).toBe(DEFAULT_CHART_DATA.colorAggregation)
  })

  it('aggregates no categories on Color', () => {
    const chart = createChart('bar', { x: 'year', color: 'country' })
    expect(resolveChartData(chart, fields).colorAggregation).toBeNull()
  })
})

describe('getValueLabel', () => {
  it('names the aggregation and the field', () => {
    const data = resolveChartData(createChart('bar', { x: 'country' }), fields)
    expect(getValueLabel(data)).toBe('Count of country')
  })

  it('names only the field for points', () => {
    const chart = createChart('scatter', { x: 'year', y: 'revenue' })
    expect(getValueLabel(resolveChartData(chart, fields))).toBe('revenue')
  })

  it('has no label without a value field', () => {
    const data = resolveChartData(createChart('bar', {}), fields)
    expect(getValueLabel(data)).toBeUndefined()
  })
})
