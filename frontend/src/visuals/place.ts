import { mergePatch } from '@/shared/mergePatch'

import type { Place } from '@/shared/blocks/place'
import type { Position } from '@/shared/blocks/position'
import type { Size } from '@/shared/blocks/size'
import type {
  ResizeDirection,
  ResizeRoom,
} from '@/shared/ui/display/getResizeCursor'
import type { NumberBounds } from '@/shared/ui/primitives/inputDraft'
import type { Visual } from './visual'

// ===== TYPES =================================================================
/** What a drag does to a place: move it, or resize it at one handle. */
export type PlaceMode = 'move' | ResizeDirection

/** Edges that follow the pointer while a visual is resized. */
export type ResizeEdges = {
  bottom: boolean
  left: boolean
  right: boolean
  top: boolean
}

/** Bounds of X, Y, width and height, by block of the place. */
export type PlaceBounds = {
  position: Record<keyof Position, NumberBounds>
  size: Record<keyof Size, NumberBounds>
}

// ===== CONSTANTS =============================================================
/**
 * The grid of the page: 60 columns split evenly by 2, 3, 4, 5 and 6, rows
 * are 8 px high (7.2).
 */
export const DASHBOARD_GRID = { columns: 60, rowHeight: 8 }

// ===== HELPERS ===============================================================
/** Whether two places share a cell. */
function isOverlapping(first: Place, second: Place): boolean {
  return (
    first.position.x < second.position.x + second.size.width &&
    second.position.x < first.position.x + first.size.width &&
    first.position.y < second.position.y + second.size.height &&
    second.position.y < first.position.y + first.size.height
  )
}

/** Keeps a number between two bounds. */
function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}

/** Edges a handle moves: one at an edge, two at a corner. */
function getResizeEdges(direction: ResizeDirection): ResizeEdges {
  return {
    bottom: direction.includes('s'),
    left: direction.includes('w'),
    right: direction.includes('e'),
    top: direction.includes('n'),
  }
}

/** Sorts visuals top to bottom, then left to right. */
function compareReadingOrder(first: Visual, second: Visual): number {
  const firstPosition = first.container.position
  const secondPosition = second.container.position
  return (
    firstPosition.y - secondPosition.y || firstPosition.x - secondPosition.x
  )
}

// ===== FUNCTIONS =============================================================
/**
 * Finds the first free place for a new visual, row by row from the top
 * left.
 * @param visuals Visuals already on the page.
 * @param size Size of the new visual.
 * @returns The top-left free place that fits.
 */
export function findFreePlace(visuals: Visual[], size: Size): Place {
  const width = Math.min(size.width, DASHBOARD_GRID.columns)
  for (let y = 0; ; y += 1) {
    for (let x = 0; x + width <= DASHBOARD_GRID.columns; x += 1) {
      const place = {
        position: { x, y },
        size: { height: size.height, width },
      }
      if (!visuals.some(({ container }) => isOverlapping(container, place))) {
        return place
      }
    }
  }
}

/**
 * Finds the visual that becomes active when another one is removed.
 * @param visuals Visuals before the removal.
 * @param id Visual that is removed.
 * @returns The next one in reading order, else the previous one, or null.
 */
export function findNeighborVisualId(
  visuals: Visual[],
  id: string,
): string | null {
  const ordered = visuals.toSorted(compareReadingOrder)
  const index = ordered.findIndex((visual) => visual.id === id)
  if (index === -1) {
    return null
  }
  return ordered[index + 1]?.id ?? ordered[index - 1]?.id ?? null
}

/**
 * Bounds of a place in the Format tab, the same as when dragging: inside
 * the columns, open downwards, never below the smallest size.
 * @param place Current place of the visual.
 * @param minSize Smallest size of its kind.
 * @returns Smallest and largest value of each number.
 */
export function getPlaceBounds(
  { position, size }: Place,
  minSize: Size,
): PlaceBounds {
  const { columns } = DASHBOARD_GRID
  return {
    position: { x: { max: columns - size.width, min: 0 }, y: { min: 0 } },
    size: {
      height: { min: minSize.height },
      width: { max: columns - position.x, min: minSize.width },
    },
  }
}

/**
 * Moves a place without leaving the grid.
 * @param place Place before the move.
 * @param delta Change in cells.
 * @returns The moved place, its size unchanged.
 */
export function movePlace({ position, size }: Place, delta: Position): Place {
  const maxX = DASHBOARD_GRID.columns - size.width
  return {
    position: {
      x: clamp(position.x + delta.x, 0, maxX),
      y: Math.max(position.y + delta.y, 0),
    },
    size,
  }
}

/**
 * Resizes a place by moving some of its edges; the others stay.
 * @param place Place before the change.
 * @param delta Change in cells.
 * @param edges Edges that follow the change.
 * @param minSize Smallest size of the kind.
 * @returns The resized place inside the grid.
 */
export function resizePlace(
  { position, size }: Place,
  delta: Position,
  edges: ResizeEdges,
  minSize: Size,
): Place {
  const right = position.x + size.width
  const bottom = position.y + size.height
  const maxWidth = DASHBOARD_GRID.columns - position.x
  const x = edges.left
    ? clamp(position.x + delta.x, 0, right - minSize.width)
    : position.x
  const y = edges.top
    ? clamp(position.y + delta.y, 0, bottom - minSize.height)
    : position.y
  const width = edges.right
    ? clamp(size.width + delta.x, minSize.width, maxWidth)
    : right - x
  const height = edges.bottom
    ? Math.max(size.height + delta.y, minSize.height)
    : bottom - y
  return { position: { x, y }, size: { height, width } }
}

/**
 * Place a visual gets while it is dragged.
 * @param place Place before the drag.
 * @param mode Move it, or resize it at one handle.
 * @param delta Way of the pointer in cells.
 * @param minSize Smallest size of the kind.
 * @returns The new place inside the grid.
 */
export function dragPlace(
  place: Place,
  mode: PlaceMode,
  delta: Position,
  minSize: Size,
): Place {
  return mode === 'move'
    ? movePlace(place, delta)
    : resizePlace(place, delta, getResizeEdges(mode), minSize)
}

/**
 * Tells whether a handle can still move. It tries one cell each way, so
 * the cursor never says anything else than the drag does.
 * @param place Current place of the visual.
 * @param direction Edge or corner the handle sits at.
 * @param minSize Smallest size of the kind.
 * @returns Whether the place can grow and shrink there.
 */
export function getResizeRoom(
  place: Place,
  direction: ResizeDirection,
  minSize: Size,
): ResizeRoom {
  const { bottom, left, right, top } = getResizeEdges(direction)
  const x = Number(right) - Number(left)
  const y = Number(bottom) - Number(top)
  const grown = dragPlace(place, direction, { x, y }, minSize)
  const shrunk = dragPlace(place, direction, { x: -x, y: -y }, minSize)
  return {
    canGrow: mergePatch(place, grown) !== place,
    canShrink: mergePatch(place, shrunk) !== place,
  }
}
