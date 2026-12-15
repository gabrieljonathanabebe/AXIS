import { describe, expect, it } from 'vitest'

import {
  getEffectiveCategoryOrder,
  isCategoryX,
} from './getEffectiveCategoryOrder'

import type { DataField } from '@/legacy/datasets/types'
import type { ChartDataSpec } from './types'

const fields: DataField[] = [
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
    name: 'order_date',
    native_grain: 'month',
    physical_type: 'date',
    semantic_role: 'temporal',
  },
  {
    name: 'year',
    native_grain: null,
    physical_type: 'integer',
    semantic_role: 'dimension',
  },
]

/** Data spec of a sum chart with the given X, top 5 and changes. */
function createData(
  x: string,
  patch: Partial<ChartDataSpec> = {},
): ChartDataSpec {
  return {
    encoding: { x, y: 'revenue' },
    aggregation: 'sum',
    colorAggregation: 'mean',
    timeGrain: null,
    sort: { by: 'category', direction: 'asc' },
    limit: { kind: 'top', count: 5 },
    ...patch,
  }
}

describe('getEffectiveCategoryOrder', () => {
  it('takes sort and limit of the spec for a text X', () => {
    expect(getEffectiveCategoryOrder(createData('country'), fields)).toEqual({
      limit: { kind: 'top', count: 5 },
      sort: { by: 'category', direction: 'asc' },
    })
  })

  it('treats a boolean X as categories', () => {
    const order = getEffectiveCategoryOrder(createData('is_result'), fields)
    expect(order).not.toBeNull()
  })

  it.each(['order_date', 'year'])('has no order for %s on X', (x) => {
    expect(getEffectiveCategoryOrder(createData(x), fields)).toBeNull()
  })

  it('has no order for charts of single rows like scatter', () => {
    const data = createData('country', { aggregation: 'none' })
    expect(getEffectiveCategoryOrder(data, fields)).toBeNull()
  })
})

describe('isCategoryX', () => {
  it.each([
    ['country', true],
    ['is_result', true],
    ['order_date', false],
    ['year', false],
  ])('tells whether %s on X holds categories', (x, expected) => {
    expect(isCategoryX(createData(x), fields)).toBe(expected)
  })

  it('has no categories without X', () => {
    expect(isCategoryX(createData('missing'), fields)).toBe(false)
  })
})
