import { expect, test } from 'vitest'

import { DEFAULT_CHART_DATA } from '@/charts/chartDefinition'
import { getChartFieldSlots, setChartField } from './chartFieldSlots'
import { resolveChartData } from './resolveChartData'

import type { ChartData } from '@/charts/chartDefinition'
import type { ChartEncoding, ChartType } from '@/charts/chartTypeDefinitions'
import type { DataField } from '@/datasets/types'

// ===== EXAMPLES ==============================================================
const ORDER_DATE: DataField = {
  name: 'order_date',
  native_grain: 'month',
  physical_type: 'date',
  semantic_role: 'temporal',
}

const COUNTRY: DataField = {
  name: 'country',
  native_grain: null,
  physical_type: 'string',
  semantic_role: 'dimension',
}

const REVENUE: DataField = {
  name: 'revenue',
  native_grain: null,
  physical_type: 'float',
  semantic_role: 'measure',
}

const FIELDS = [ORDER_DATE, COUNTRY, REVENUE]

// ===== HELPERS ===============================================================
/**
 * Lists the slots of a chart with the settings each shows.
 * @param type Type of the chart.
 * @param encoding Fields the chart holds, by slot.
 * @returns E.g. { x: ['timeGrain'], y: ['aggregation'] }.
 */
function getSettings(
  type: ChartType,
  encoding: ChartEncoding,
): Record<string, string[]> {
  const chart = { data: { ...DEFAULT_CHART_DATA, encoding }, type }
  const slots = getChartFieldSlots(chart, resolveChartData(chart, FIELDS))
  return Object.fromEntries(slots.map(({ key, settings }) => [key, settings]))
}

// ===== TESTS =================================================================
test('lists the slots of the type with their fields', () => {
  const chart = {
    data: { ...DEFAULT_CHART_DATA, encoding: { x: 'country' } },
    type: 'bar' as const,
  }
  const slots = getChartFieldSlots(chart, resolveChartData(chart, FIELDS))
  expect(slots.map(({ fieldName, key }) => [key, fieldName])).toEqual([
    ['x', 'country'],
    ['y', null],
    ['color', null],
  ])
})

test('fits a field by its role', () => {
  const chart = { data: DEFAULT_CHART_DATA, type: 'bar' as const }
  const [x] = getChartFieldSlots(chart, resolveChartData(chart, FIELDS))
  expect(x.fit(COUNTRY)).toBe('recommended')
  expect(x.fit(ORDER_DATE)).toBe('supported')
  expect(x.fit(REVENUE)).toBe('invalid')
})

test('shows each setting under the field it sums up', () => {
  expect(
    getSettings('bar', { color: 'revenue', x: 'order_date', y: 'revenue' }),
  ).toEqual({
    color: ['colorAggregation'],
    x: ['timeGrain'],
    y: ['aggregation'],
  })
})

test('hides what has no choice', () => {
  expect(getSettings('bar', { color: 'country', x: 'country' })).toEqual({
    color: [],
    x: [],
    y: [],
  })
  expect(getSettings('scatter', { x: 'order_date', y: 'revenue' })).toEqual({
    color: [],
    size: [],
    x: [],
    y: [],
  })
})

test('changes only the encoding', () => {
  const data: ChartData = {
    ...DEFAULT_CHART_DATA,
    aggregation: 'mean',
    encoding: { x: 'country', y: 'revenue' },
  }
  const chart = { data, type: 'bar' as const }
  expect(setChartField(chart, 'color', COUNTRY)).toEqual({
    data: { encoding: { color: 'country', x: 'country', y: 'revenue' } },
  })
  expect(setChartField(chart, 'y', null)).toEqual({
    data: { encoding: { x: 'country' } },
  })
  expect(setChartField(chart, 'size', REVENUE)).toEqual({})
})
