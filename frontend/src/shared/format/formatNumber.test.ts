import { expect, test } from 'vitest'

import {
  DEFAULT_NUMBER_FORMAT,
  NOTATION_OPTIONS,
} from '@/shared/blocks/numberFormat'
import { createNumberFormatter, resolveNumberFormat } from './formatNumber'

import type { NumberFormat } from '@/shared/blocks/numberFormat'

/**
 * Formats a value in the default format with some changes.
 * @param value Number to format.
 * @param changes What differs from the default format.
 */
function format(value: number, changes: Partial<NumberFormat>): string {
  return createNumberFormatter({ ...DEFAULT_NUMBER_FORMAT, ...changes })(value)
}

test('lets the type decide how many decimals show', () => {
  expect(format(1234.567, {})).toBe('1,234.57')
  expect(format(0.1234, { type: 'percent' })).toBe('12.3%')
  expect(format(1200, { type: 'EUR' })).toBe('€1,200.00')
  expect(format(1200, { type: 'JPY' })).toBe('¥1,200')
})

test('keeps the chosen decimals, also when compact', () => {
  expect(format(1234, { decimals: 1 })).toBe('1,234.0')
  expect(format(1234, { compact: true, decimals: 2 })).toBe('1.23K')
})

test.each([
  [78.104, {}, '78.1'],
  [78.104, { type: 'USD' }, '$78.10'],
  [4.27, {}, '4.27'],
  [999.6, {}, '999.6'],
  [-78.104, {}, '-78.1'],
  [78.104, { decimals: 0 }, '78'],
  [1200, {}, '1.2K'],
  [-1200, {}, '-1.2K'],
] as const)('is compact only from 1,000: %d %j', (value, changes, text) => {
  expect(format(value, { ...changes, compact: true })).toBe(text)
})

test('ignores the compact notation for a percentage', () => {
  expect(format(0.125, { compact: true, type: 'percent' })).toBe('12.5%')
})

test('puts prefix and suffix around the number', () => {
  expect(format(5, { prefix: '~', suffix: ' days' })).toBe('~5 days')
})

test('follows another format only where it is on Auto', () => {
  const axis: NumberFormat = {
    compact: false,
    decimals: 1,
    prefix: '~',
    suffix: '',
    type: 'EUR',
  }
  const own = { ...DEFAULT_NUMBER_FORMAT, compact: true, suffix: ' net' }
  expect(resolveNumberFormat(own, axis)).toEqual({
    compact: true,
    decimals: 1,
    prefix: '',
    suffix: ' net',
    type: 'EUR',
  })
  const fixed = { ...own, decimals: 0, type: 'number' as const }
  expect(resolveNumberFormat(fixed, axis)).toEqual(fixed)
})

test('writes the notations as their options show them', () => {
  for (const { label, value } of NOTATION_OPTIONS) {
    expect(format(1200, { compact: value })).toBe(label)
  }
})
