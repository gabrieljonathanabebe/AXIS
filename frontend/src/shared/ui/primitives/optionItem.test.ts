import { Circle, Square } from 'lucide-react'
import { expect, test } from 'vitest'

import { createAutoOption } from './optionItem'

import type { OptionItem } from './optionItem'

// ===== EXAMPLES ==============================================================
const SYMBOLS: OptionItem<string>[] = [
  { icon: Circle, label: 'Circle', value: 'circle' },
  { icon: Square, label: 'Square', value: 'rect' },
]

// ===== TESTS =================================================================
test('takes icon and name of the option Auto resolves to', () => {
  expect(createAutoOption(SYMBOLS, 'rect')).toEqual({
    icon: Square,
    label: 'Auto (Square)',
    shortLabel: 'Square',
    value: null,
  })
})

test('stays a plain Auto when no option matches', () => {
  expect(createAutoOption(SYMBOLS, null)).toEqual({
    label: 'Auto',
    value: null,
  })
})
