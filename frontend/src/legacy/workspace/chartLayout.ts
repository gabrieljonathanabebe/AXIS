import type {
  ObjectContainer,
  ObjectPlace,
  ObjectPosition,
  ObjectSize,
} from '@/legacy/objects/object'
import type { ObjectInstance } from '@/legacy/objects/objectRegistry'
import type { NumberBounds } from '@/shared/ui/primitives/inputDraft'

// ===== TYPES =================================================================
export type GridDelta = ObjectPosition

/** The parts of a container that moving and resizing change. */
export type ContainerPlace = Pick<ObjectContainer, 'layout' | 'position'>

export type ResizeEdges = {
  bottom: boolean
  left: boolean
  right: boolean
  top: boolean
}

/** Bounds of X | Y and W | H, one record per group of the container. */
export type PlaceBounds = {
  layout: Record<keyof ObjectSize, NumberBounds>
  position: Record<keyof ObjectPosition, NumberBounds>
}

// ===== CONSTANTS =============================================================
export const CHART_GRID = {
  columns: 24,
  rowHeight: 16,
}

// ===== HELPERS ===============================================================
function isOverlapping(first: ObjectPlace, second: ObjectPlace): boolean {
  return (
    first.position.x < second.position.x + second.layout.width &&
    second.position.x < first.position.x + first.layout.width &&
    first.position.y < second.position.y + second.layout.height &&
    second.position.y < first.position.y + first.layout.height
  )
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}

/** Sorts objects top to bottom, then left to right. */
function compareReadingOrder(
  first: ObjectInstance,
  second: ObjectInstance,
): number {
  const firstPosition = first.container.position
  const secondPosition = second.container.position
  return (
    firstPosition.y - secondPosition.y || firstPosition.x - secondPosition.x
  )
}

// ===== FUNCTIONS =============================================================
/**
 * Finds the first free spot for an object, row by row from the top left.
 * @param objects Objects already on the canvas.
 * @param size Size of the new object.
 * @returns The place of the new object, overlapping no other.
 */
export function findFreePlace(
  objects: ObjectInstance[],
  size: ObjectSize,
): ObjectPlace {
  const layout = {
    height: size.height,
    width: Math.min(size.width, CHART_GRID.columns),
  }
  for (let y = 0; ; y += 1) {
    for (let x = 0; x + layout.width <= CHART_GRID.columns; x += 1) {
      const place = { layout, position: { x, y } }
      const isFree = objects.every((object) => {
        return !isOverlapping(object.container, place)
      })
      if (isFree) {
        return place
      }
    }
  }
}

/**
 * Finds the object to select when another one is removed.
 * @param objects Objects before the removal.
 * @param objectId Object that is removed.
 * @returns The next object in reading order, else the previous one, or null.
 */
export function findNeighborObjectId(
  objects: ObjectInstance[],
  objectId: string,
): string | null {
  const ordered = [...objects].sort(compareReadingOrder)
  const index = ordered.findIndex((object) => object.id === objectId)
  if (index === -1) {
    return null
  }
  return ordered[index + 1]?.id ?? ordered[index - 1]?.id ?? null
}

/**
 * Bounds of X | Y and W | H, the same as when dragging: inside the grid
 * columns, open downwards and not below the minimum size.
 * @param place Current position and size.
 * @param minSize Smallest size the object may get.
 * @returns Smallest and largest value of x and y, width and height.
 */
export function getPlaceBounds(
  { layout, position }: ObjectPlace,
  minSize: ObjectSize,
): PlaceBounds {
  return {
    layout: {
      height: { min: minSize.height },
      width: { max: CHART_GRID.columns - position.x, min: minSize.width },
    },
    position: {
      x: { max: CHART_GRID.columns - layout.width, min: 0 },
      y: { min: 0 },
    },
  }
}

/**
 * Moves a container by grid cells without leaving the grid.
 * @param place Position and layout of the container.
 * @param delta Change in grid cells.
 * @returns The moved position with the layout unchanged.
 */
export function movePlace(
  { layout, position }: ContainerPlace,
  delta: GridDelta,
): ContainerPlace {
  return {
    layout,
    position: {
      x: clamp(position.x + delta.x, 0, CHART_GRID.columns - layout.width),
      y: Math.max(position.y + delta.y, 0),
    },
  }
}

/**
 * Resizes a container by moving the given edges, down to the minimum
 * size; the padding stays.
 * @param place Position and layout of the container.
 * @param delta Change in grid cells.
 * @param edges Edges that follow the change.
 * @param minSize Smallest size the object may get.
 * @returns The resized position and layout, without leaving the grid.
 */
export function resizePlace(
  { layout, position }: ContainerPlace,
  delta: GridDelta,
  edges: ResizeEdges,
  minSize: ObjectSize,
): ContainerPlace {
  const right = position.x + layout.width
  const bottom = position.y + layout.height
  const x = edges.left
    ? clamp(position.x + delta.x, 0, right - minSize.width)
    : position.x
  const y = edges.top
    ? clamp(position.y + delta.y, 0, bottom - minSize.height)
    : position.y
  const width = edges.right
    ? clamp(
        layout.width + delta.x,
        minSize.width,
        CHART_GRID.columns - position.x,
      )
    : right - x
  const height = edges.bottom
    ? Math.max(layout.height + delta.y, minSize.height)
    : bottom - y
  return { layout: { ...layout, height, width }, position: { x, y } }
}
