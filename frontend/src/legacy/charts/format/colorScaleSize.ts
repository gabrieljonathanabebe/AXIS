import { getSideOrientation } from '@/legacy/shared/position'

import type { ColorScaleAppearance } from '@/legacy/charts/types'
import type { Side } from '@/legacy/shared/position'
import type { Part } from '@/legacy/shared/ui/groups/createParts'
import type { NumberUnit } from '@/shared/ui/controls/numberUnits'
import type { NumberBounds } from '@/shared/ui/primitives/inputDraft'

// ===== TYPES =================================================================
/** Width and height of the bar, as the Layout group shows them. */
type LayoutSize<T> = { height: T; width: T }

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
export function toLayoutSize<T>(
  { across, along }: SideSize<T>,
  side: Side,
): LayoutSize<T> {
  return getSideOrientation(side) === 'vertical'
    ? { height: along, width: across }
    : { height: across, width: along }
}

/**
 * Size along and across the side from W | H, the reverse of `toLayoutSize`;
 * a field the layout lacks stays empty.
 * @param size Width and height, e.g. only the changed width.
 * @param side Side the bar stands at.
 * @returns Size along and across the side.
 */
export function toSideSize<T>(
  { height, width }: Partial<LayoutSize<T>>,
  side: Side,
): Partial<SideSize<T>> {
  return getSideOrientation(side) === 'vertical'
    ? { across: width, along: height }
    : { across: height, along: width }
}

/**
 * Layout part of the bar of a color scale: W | H from its length and
 * thickness. The spec keeps those, so a moved scale keeps its shape.
 * @param part Color scale with its handler.
 * @returns Bounds, name, unit, width, height and a handler.
 */
export function createSizeLayout({
  value,
  onChange,
}: Pick<Part<ColorScaleAppearance>, 'value' | 'onChange'>): Part<
  LayoutSize<number>
> & { bounds: LayoutSize<NumberBounds>; unit: NumberUnit } {
  const { side } = value.position
  const { length, thickness } = value.size
  return {
    bounds: toLayoutSize(SIZE_BOUNDS, side),
    label: 'Color scale',
    unit: 'px',
    value: toLayoutSize({ across: thickness, along: length }, side),
    onChange: (size) => {
      const { across = thickness, along = length } = toSideSize(size, side)
      onChange({ ...value, size: { length: along, thickness: across } })
    },
  }
}
