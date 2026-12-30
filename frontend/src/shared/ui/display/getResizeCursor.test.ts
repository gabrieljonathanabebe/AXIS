import { expect, test } from 'vitest'

import { getResizeCursor } from './getResizeCursor'

import type { ResizeDirection } from './getResizeCursor'

test.each<[ResizeDirection, string, string, string]>([
  ['e', 'ew-resize', 'e-resize', 'w-resize'],
  ['n', 'ns-resize', 'n-resize', 's-resize'],
  ['sw', 'nesw-resize', 'sw-resize', 'ne-resize'],
])('shows where the handle %s can go', (direction, both, outwards, inwards) => {
  expect(getResizeCursor(direction, { canGrow: true, canShrink: true })).toBe(
    both,
  )
  expect(getResizeCursor(direction, { canGrow: true, canShrink: false })).toBe(
    outwards,
  )
  expect(getResizeCursor(direction, { canGrow: false, canShrink: true })).toBe(
    inwards,
  )
  expect(getResizeCursor(direction, { canGrow: false, canShrink: false })).toBe(
    'default',
  )
})
