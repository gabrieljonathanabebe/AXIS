import { describe, expect, it } from 'vitest'

import { isCategoryField, isDateField } from './semanticRoles'

import type { DataField, PhysicalType } from './types'

/**
 * Builds a field of the given physical type; role and grain do not matter.
 * @param physicalType Physical type of the field.
 * @returns A dimension named after its type.
 */
function createField(physicalType: PhysicalType): DataField {
  return {
    name: physicalType,
    native_grain: null,
    physical_type: physicalType,
    semantic_role: 'dimension',
  }
}

describe('field checks', () => {
  it.each([
    ['date', true, false],
    ['datetime', true, false],
    ['string', false, true],
    ['boolean', false, true],
    ['integer', false, false],
    ['float', false, false],
  ] as const)(
    'reads a %s field as date %s, category %s',
    (physicalType, isDate, isCategory) => {
      const field = createField(physicalType)
      expect(isDateField(field)).toBe(isDate)
      expect(isCategoryField(field)).toBe(isCategory)
    },
  )
})
