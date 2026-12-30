import { expect, test } from 'vitest'

import {
  dragPlace,
  findFreePlace,
  findNeighborVisualId,
  getPlaceBounds,
  getResizeRoom,
  movePlace,
  resizePlace,
} from './place'
import { createVisual } from './visual'

import type { Place } from '@/shared/blocks/place'
import type { ResizeEdges } from './place'
import type { Visual } from './visual'

// ===== EXAMPLES ==============================================================
const CARD_SIZE = { height: 21, width: 12 }
const MIN_SIZE = { height: 15, width: 10 }

/** A place in the middle of the grid, with room on every side. */
const PLACE: Place = {
  position: { x: 20, y: 10 },
  size: { height: 20, width: 20 },
}

// ===== HELPERS ===============================================================
/**
 * Adds cards of one size, each in the first free place.
 * @param count Number of cards.
 * @returns The cards in the order they were added.
 */
function createCards(count: number): Visual[] {
  const cards: Visual[] = []
  for (let index = 0; index < count; index += 1) {
    const place = findFreePlace(cards, CARD_SIZE)
    cards.push(createVisual('card', 'singleValue', {}, place))
  }
  return cards
}

/** Names the edges that move; all others stay. */
function createEdges(edges: Partial<ResizeEdges>): ResizeEdges {
  return { bottom: false, left: false, right: false, top: false, ...edges }
}

// ===== TESTS =================================================================
test('fits five cards of 12 columns in one row', () => {
  const positions = createCards(6).map(({ container }) => container.position)
  expect(positions).toEqual([
    { x: 0, y: 0 },
    { x: 12, y: 0 },
    { x: 24, y: 0 },
    { x: 36, y: 0 },
    { x: 48, y: 0 },
    { x: 0, y: 21 },
  ])
})

test('finds the next visual in reading order, else the previous one', () => {
  const [first, second, third] = createCards(3)
  const visuals = [third, first, second]
  expect(findNeighborVisualId(visuals, first.id)).toBe(second.id)
  expect(findNeighborVisualId(visuals, third.id)).toBe(second.id)
  expect(findNeighborVisualId([first], first.id)).toBeNull()
  expect(findNeighborVisualId(visuals, 'unknown')).toBeNull()
})

test('moves a place only inside the columns', () => {
  const { size } = PLACE
  expect(movePlace(PLACE, { x: 3, y: -4 })).toEqual({
    position: { x: 23, y: 6 },
    size,
  })
  expect(movePlace(PLACE, { x: 99, y: -99 })).toEqual({
    position: { x: 40, y: 0 },
    size,
  })
})

test('resizes a place at the edges that move', () => {
  const rightBottom = createEdges({ bottom: true, right: true })
  expect(resizePlace(PLACE, { x: 99, y: 5 }, rightBottom, MIN_SIZE)).toEqual({
    position: { x: 20, y: 10 },
    size: { height: 25, width: 40 },
  })
  const leftTop = createEdges({ left: true, top: true })
  expect(resizePlace(PLACE, { x: 99, y: 99 }, leftTop, MIN_SIZE)).toEqual({
    position: { x: 30, y: 15 },
    size: MIN_SIZE,
  })
})

test('drags a whole place, or the edges of one handle', () => {
  const delta = { x: 2, y: 3 }
  expect(dragPlace(PLACE, 'move', delta, MIN_SIZE)).toEqual({
    position: { x: 22, y: 13 },
    size: { height: 20, width: 20 },
  })
  expect(dragPlace(PLACE, 'ne', delta, MIN_SIZE)).toEqual({
    position: { x: 20, y: 13 },
    size: { height: 17, width: 22 },
  })
})

test('knows where a handle can still go', () => {
  const smallest: Place = { position: { x: 0, y: 0 }, size: MIN_SIZE }
  expect(getResizeRoom(PLACE, 'se', MIN_SIZE)).toEqual({
    canGrow: true,
    canShrink: true,
  })
  expect(getResizeRoom(smallest, 'e', MIN_SIZE)).toEqual({
    canGrow: true,
    canShrink: false,
  })
  expect(getResizeRoom(smallest, 'nw', MIN_SIZE)).toEqual({
    canGrow: false,
    canShrink: false,
  })
})

test('bounds the fields of a place like dragging it', () => {
  expect(getPlaceBounds(PLACE, MIN_SIZE)).toEqual({
    position: { x: { max: 40, min: 0 }, y: { min: 0 } },
    size: { height: { min: 15 }, width: { max: 40, min: 10 } },
  })
})
