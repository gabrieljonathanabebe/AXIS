import { ALIGNMENT_LABELS } from './alignment'

import type { ControlForm } from '@/shared/ui/form/Control'
import type { Alignment } from './alignment'

// ===== TYPES =================================================================
/** Edge of a surface something is docked at. */
export type Side = 'top' | 'right' | 'bottom' | 'left'

/** Place of a docked element, e.g. a legend at the start of the top. */
export type Anchor = { alignment: Alignment; side: Side }

/** Direction in which an element lines up its items. */
export type Orientation = 'horizontal' | 'vertical'

// ===== CONSTANTS =============================================================
/** Names of the sides, e.g. in the field of an anchor. */
const SIDE_LABELS: Record<Side, string> = {
  bottom: 'Bottom',
  left: 'Left',
  right: 'Right',
  top: 'Top',
}

// ===== FUNCTIONS =============================================================
/**
 * Direction of an element at a side: along the top and bottom it runs
 * horizontally, along the left and right vertically, e.g. a legend.
 * @param side Side the element is docked at.
 * @returns The orientation that follows from the side.
 */
export function getSideOrientation(side: Side): Orientation {
  return side === 'left' || side === 'right' ? 'vertical' : 'horizontal'
}

/**
 * Tells an edge from another place, e.g. a label inside its mark.
 * @param place Place of an element.
 * @returns True when the place is one of the four sides.
 */
export function isSide(place: string): place is Side {
  return Object.hasOwn(SIDE_LABELS, place)
}

/**
 * Names an anchor, e.g. "Right · Center" for a legend in the middle of
 * the right side.
 * @param anchor Side and the place along it.
 * @returns The name, e.g. for its field.
 */
export function getAnchorLabel({ alignment, side }: Anchor): string {
  return `${SIDE_LABELS[side]} · ${ALIGNMENT_LABELS[alignment]}`
}

// ===== FORM ==================================================================
/** Edits an anchor, also one that may be Auto, e.g. of a legend. */
export const ANCHOR_CONTROL_FORM = {
  kind: 'anchor',
  label: 'Position',
} satisfies ControlForm<Anchor>
