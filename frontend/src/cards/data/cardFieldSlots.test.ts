import { expect, test } from 'vitest'

import { DEFAULT_CARD_DATA } from '@/cards/cardDefinition'
import { getCardFieldSlots, setCardField } from './cardFieldSlots'
import { resolveCardData } from './resolveCardData'

import type { DataField } from '@/datasets/types'

// ===== EXAMPLES ==============================================================
const REVENUE: DataField = {
  name: 'revenue',
  native_grain: null,
  physical_type: 'float',
  semantic_role: 'measure',
}

const COUNTRY: DataField = {
  name: 'country',
  native_grain: null,
  physical_type: 'string',
  semantic_role: 'dimension',
}

// ===== TESTS =================================================================
test.each([
  ['revenue', ['aggregation']],
  ['country', []],
  [null, []],
])('shows the settings of the field %s', (field, settings) => {
  const card = { data: { ...DEFAULT_CARD_DATA, field } }
  const data = resolveCardData(card, [REVENUE, COUNTRY])
  const [slot] = getCardFieldSlots(card, data)
  expect(slot.fieldName).toBe(field)
  expect(slot.settings).toEqual(settings)
})

test('takes every field, a measure best', () => {
  const card = { data: DEFAULT_CARD_DATA }
  const [slot] = getCardFieldSlots(card, resolveCardData(card, []))
  expect(slot.fit(REVENUE)).toBe('recommended')
  expect(slot.fit(COUNTRY)).toBe('supported')
})

test('changes only the field', () => {
  const card = { data: { ...DEFAULT_CARD_DATA, field: 'revenue' } }
  expect(setCardField(card, 'field', COUNTRY)).toEqual({
    data: { field: 'country' },
  })
  expect(setCardField(card, 'field', null)).toEqual({ data: { field: null } })
})
