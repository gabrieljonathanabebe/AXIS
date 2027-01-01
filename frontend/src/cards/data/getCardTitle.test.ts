import { expect, test } from 'vitest'

import { DEFAULT_CARD_DATA } from '@/cards/cardDefinition'
import {
  getCardCaption,
  getDefaultCardCaption,
  getDefaultCardTitle,
} from './getCardTitle'
import { resolveCardData } from './resolveCardData'

import type { DataField } from '@/datasets/types'
import type {
  DataSelection,
  SelectionFilter,
} from '@/queries/selection/dataSelection'
import type { ResolvedCardData } from './resolveCardData'

// ===== EXAMPLES ==============================================================
const FIELDS: DataField[] = [
  {
    name: 'revenue',
    native_grain: null,
    physical_type: 'float',
    semantic_role: 'measure',
  },
  {
    name: 'country',
    native_grain: null,
    physical_type: 'string',
    semantic_role: 'dimension',
  },
]

const GERMANY: SelectionFilter = {
  field: 'country',
  kind: 'values',
  values: ['Germany'],
}

const PRICE_RANGE: SelectionFilter = {
  field: 'price',
  kind: 'range',
  max: 20.75,
  min: 10.25,
}

// ===== HELPERS ===============================================================
/**
 * Resolves a new card that got a field.
 * @param field Name of the field, or null without one.
 * @returns The resolved data title and caption read.
 */
function resolve(field: string | null): ResolvedCardData {
  return resolveCardData({ data: { ...DEFAULT_CARD_DATA, field } }, FIELDS)
}

/**
 * Creates a selection made in another visual.
 * @param filters What is selected; none means no selection.
 */
function select(filters: SelectionFilter[]): DataSelection | null {
  return filters.length > 0 ? { filters, sourceVisualId: 'chart' } : null
}

// ===== TESTS =================================================================
test.each([
  [null, 'Rows', 'Count of rows'],
  ['revenue', 'revenue', 'Sum of revenue'],
  ['country', 'country', 'Count of country'],
])('names a new card with the field %s', (field, title, caption) => {
  const data = resolve(field)
  expect(getDefaultCardTitle(data)).toBe(title)
  expect(getDefaultCardCaption(data)).toBe(caption)
})

test.each([
  [[], 'Sum of revenue'],
  [[GERMANY], 'Germany · Sum of revenue'],
  [[PRICE_RANGE], 'Filtered · Sum of revenue'],
  [[GERMANY, PRICE_RANGE], 'Filtered · Sum of revenue'],
])('puts the selection in front of the caption: %j', (filters, shown) => {
  expect(getCardCaption('Sum of revenue', select(filters))).toBe(shown)
})
