import { expect, test } from 'vitest'

import { getResizeCursor } from './getResizeCursor'

test.each([
  ['both ways', { left: true, right: true }, 'ew-resize'],
  ['only to the right', { left: false, right: true }, 'e-resize'],
  ['only to the left', { left: true, right: false }, 'w-resize'],
])('shows that a handle moves %s', (_room, room, cursor) => {
  expect(getResizeCursor(room)).toBe(cursor)
})
