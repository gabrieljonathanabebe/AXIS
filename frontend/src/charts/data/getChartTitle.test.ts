import { describe, expect, it } from 'vitest'

import { DEFAULT_CHART_DATA } from '@/charts/chartDefinition'
import { getValueLabel } from './getChartTitle'
import { resolveChartData } from './resolveChartData'

import type { ChartEncoding, ChartType } from '@/charts/chartTypeDefinitions'
import type { DataField } from '@/datasets/types'
import type { ResolvedChartData } from './resolveChartData'

// ===== EXAMPLES ==============================================================
const fields: DataField[] = [
  {
    name: 'revenue',
    native_grain: null,
    physical_type: 'float',
    semantic_role: 'measure',
  },
  {
    name: 'year',
    native_grain: null,
    physical_type: 'integer',
    semantic_role: 'dimension',
  },
  {
    name: 'country',
    native_grain: null,
    physical_type: 'string',
    semantic_role: 'dimension',
  },
]

/**
 * Resolves a chart from the default data with the given fields.
 * @param type Type of the chart.
 * @param encoding Field names by encoding.
 * @returns The resolved data the titles read.
 */
function resolve(type: ChartType, encoding: ChartEncoding): ResolvedChartData {
  const data = { ...DEFAULT_CHART_DATA, encoding }
  return resolveChartData({ type, data }, fields)
}

// ===== TESTS =================================================================
describe('getValueLabel', () => {
  it('names the aggregation and the field', () => {
    const data = resolve('bar', { x: 'country' })
    expect(getValueLabel(data)).toBe('Count of country')
  })

  it('names only the field for points', () => {
    const data = resolve('scatter', { x: 'year', y: 'revenue' })
    expect(getValueLabel(data)).toBe('revenue')
  })

  it('has no label without a value field', () => {
    expect(getValueLabel(resolve('bar', {}))).toBeUndefined()
  })
})
