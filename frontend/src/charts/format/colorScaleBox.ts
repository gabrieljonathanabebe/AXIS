import { getSideOrientation } from '@/shared/layout'

import type { ColorScaleAppearance } from '@/charts/types'
import type { Side } from '@/shared/layout'
import type { Part } from '@/shared/ui/groups/createParts'
import type { LayoutBox } from '@/shared/ui/rows/BoxRow'

// ===== TYPES =================================================================
type ContinuousColorScale = ColorScaleAppearance['continuous']

/** Width and height of the bar, as the Layout group shows them. */
type BoxSize<T> = { height: T; width: T }

/** Size of the bar along its side and across it, as the spec keeps it. */
type SideSize<T> = { across: T; along: T }

// ===== CONSTANTS =============================================================
/** Bounds of the bar along its side and across it, in pixels. */
const SIZE_BOUNDS = {
  across: { max: 48, min: 4 },
  along: { max: 480, min: 40 },
}

// ===== FUNCTIONS =============================================================
/**
 * W | H of a bar from its size along and across its side: lying at the top
 * or bottom, W is its length; standing at the left or right, H is.
 * @param size Size along and across the side, e.g. length and thickness.
 * @param side Side the bar stands at.
 * @returns Width and height of the bar.
 */
export function toBoxSize<T>(
  { across, along }: SideSize<T>,
  side: Side,
): BoxSize<T> {
  return getSideOrientation(side) === 'vertical'
    ? { height: along, width: across }
    : { height: across, width: along }
}

/**
 * Size along and across the side from W | H, the reverse of `toBoxSize`;
 * a field the box lacks stays empty.
 * @param box Width and height, e.g. only the changed width.
 * @param side Side the bar stands at.
 * @returns Size along and across the side.
 */
export function toSideSize<T>(
  { height, width }: Partial<BoxSize<T>>,
  side: Side,
): Partial<SideSize<T>> {
  return getSideOrientation(side) === 'vertical'
    ? { across: width, along: height }
    : { across: height, along: width }
}

/**
 * W | H of the bar of a color scale for the Layout group. The spec keeps
 * length and thickness, so a moved scale keeps its shape.
 * @param part Color scale with its handler.
 * @returns Box with width, height, bounds and unit of the bar.
 */
export function createSizeBox({
  value,
  onChange,
}: Pick<Part<ContinuousColorScale>, 'value' | 'onChange'>): LayoutBox {
  const { side } = value.position
  const { length, thickness } = value.size
  return {
    bounds: toBoxSize(SIZE_BOUNDS, side),
    unit: 'px',
    unitName: 'pixels',
    value: toBoxSize({ across: thickness, along: length }, side),
    onChange: (patch) => {
      const { across = thickness, along = length } = toSideSize(patch, side)
      onChange({ ...value, size: { length: along, thickness: across } })
    },
  }
}
