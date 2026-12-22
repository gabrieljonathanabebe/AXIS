import { describe, expect, it } from 'vitest'

import {
  AGGREGATIONS,
  getAggregatedLabel,
  getAggregations,
} from './aggregations'

import type { DataField, SemanticRole } from '@/datasets/types'

/**
 * Builds a number field with the given role.
 * @param role Semantic role of the field.
 * @returns A float field named "profit".
 */
function createField(role: SemanticRole): DataField {
  return {
    name: 'profit',
    native_grain: null,
    physical_type: 'float',
    semantic_role: role,
  }
}

describe('getAggregations', () => {
  it('offers every aggregation for a measure', () => {
    expect(getAggregations(createField('measure'))).toEqual(AGGREGATIONS)
  })

  it.each(['dimension', 'identifier', 'temporal'] as const)(
    'only counts a %s',
    (role) => {
      expect(getAggregations(createField(role))).toEqual(['count'])
    },
  )

  it('only counts without a field', () => {
    expect(getAggregations(undefined)).toEqual(['count'])
  })
})

describe('getAggregatedLabel', () => {
  it('names the aggregation and the field', () => {
    expect(getAggregatedLabel('profit', 'mean')).toBe('Mean of profit')
  })
})
