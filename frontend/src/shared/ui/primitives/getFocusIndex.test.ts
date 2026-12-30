import { expect, test } from 'vitest'

import { getFocusIndex } from './getFocusIndex'

test('steps through a list and around its ends', () => {
  expect(getFocusIndex('ArrowDown', 0, 3, 'vertical')).toBe(1)
  expect(getFocusIndex('ArrowDown', 2, 3, 'vertical')).toBe(0)
  expect(getFocusIndex('ArrowLeft', 0, 3, 'horizontal')).toBe(2)
  expect(getFocusIndex('Home', 2, 3, 'vertical')).toBe(0)
  expect(getFocusIndex('End', 0, 3, 'vertical')).toBe(2)
})

test('enters a list without focus at its near end', () => {
  expect(getFocusIndex('ArrowDown', -1, 3, 'vertical')).toBe(0)
  expect(getFocusIndex('ArrowUp', -1, 3, 'vertical')).toBe(2)
})

test('leaves every other key alone', () => {
  expect(getFocusIndex('ArrowRight', 0, 3, 'vertical')).toBeNull()
  expect(getFocusIndex('a', 0, 3, 'vertical')).toBeNull()
})
