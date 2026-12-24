import { expect, test } from 'vitest'

import { getPaletteKey, PALETTE_OPTIONS } from './paletteOptions'

// ===== TESTS =================================================================
test('tells the palette of the style from fixed colors', () => {
  expect(getPaletteKey(null)).toBe('style')
  expect(getPaletteKey(['#2563EB', '#DC2626'])).toBe('#2563EB,#DC2626')
})

test('finds the option of a loaded copy, and none for changed colors', () => {
  const [, vivid] = PALETTE_OPTIONS
  /**
   * Finds the option whose key matches the colors of a chart.
   * @param palette Colors of the chart.
   * @returns The name of the option, if one matches.
   */
  function findLabel(palette: string[] | null): string | undefined {
    const key = getPaletteKey(palette)
    return PALETTE_OPTIONS.find(({ value }) => getPaletteKey(value) === key)
      ?.label
  }
  expect(findLabel([...(vivid.value ?? [])])).toBe('Vivid')
  expect(findLabel(['#000000'])).toBeUndefined()
})
