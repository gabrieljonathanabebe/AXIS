import type { Alignment } from './alignment'

// ===== TYPES =================================================================
/** Edge of a surface an element sits at, e.g. the legend in a chart. */
export type Side = 'top' | 'right' | 'bottom' | 'left'

/** Direction in which an element lines up its items. */
export type Orientation = 'horizontal' | 'vertical'

/**
 * Where an element sits, the one source of every position. Each element
 * keeps only the fields it has: a side and the place along it, e.g.
 * `Pick<Position, 'alignment' | 'side'>` for a legend at the top left, or
 * a point, e.g. `Pick<Position, 'x' | 'y'>` for a container on the grid.
 * It may name its own sides, e.g. `Position<DataLabelPosition>` for data
 * labels, which also sit inside.
 */
export type Position<TSide extends string = Side> = {
  /** Place along the side, e.g. the start of the top. */
  alignment: Alignment
  side: TSide
  /** Distance from the left edge, in the unit of the element. */
  x: number
  /** Distance from the top edge, in the unit of the element. */
  y: number
}

/** Any part of a position, e.g. only the side of the data labels. */
export type PartialPosition = Partial<Position<string>>

// ===== CONSTANTS =============================================================
const SIDES: string[] = ['top', 'right', 'bottom', 'left'] satisfies Side[]

/** Names of the sides, e.g. for a position field. */
const SIDE_LABELS = {
  bottom: 'Bottom',
  left: 'Left',
  right: 'Right',
  top: 'Top',
} satisfies Record<Side, string>

/** Words of a place along the top or bottom side. */
const ALIGNMENT_WORDS = {
  center: 'center',
  end: 'right',
  start: 'left',
} satisfies Record<Alignment, string>

// ===== FUNCTIONS =============================================================
/**
 * Direction of an element at a side: along the top and bottom it runs
 * horizontally, along the left and right vertically, e.g. a legend.
 * @param side Side the element sits at.
 * @returns The orientation that follows from the side.
 */
export function getSideOrientation(side: Side): Orientation {
  return side === 'left' || side === 'right' ? 'vertical' : 'horizontal'
}

/**
 * Tells an edge from another position, e.g. a label inside its mark.
 * @param position Position of an element.
 * @returns True when the position is one of the four sides.
 */
export function isSide(position: string): position is Side {
  return SIDES.includes(position)
}

/**
 * Names a place around a plot, e.g. "Top left" for a legend at the top,
 * at the start. A left or right side, and a place without alignment, is
 * named by its side alone, e.g. "Right".
 * @param position Side the element sits at.
 * @param alignment Place along the side, if the element has one.
 * @returns The name, e.g. for a cell of the position grid or its field.
 */
export function getPositionLabel(
  position: Side,
  alignment?: Alignment,
): string {
  const side = SIDE_LABELS[position]
  if (!alignment || getSideOrientation(position) === 'vertical') {
    return side
  }
  return `${side} ${ALIGNMENT_WORDS[alignment]}`
}
