// ===== TYPES =================================================================
/** Edge or corner something is resized at, e.g. `ne` for the top right. */
export type ResizeDirection = 'e' | 'n' | 'ne' | 'nw' | 's' | 'se' | 'sw' | 'w'

/** Whether a handle can still move outwards and inwards. */
export type ResizeRoom = { canGrow: boolean; canShrink: boolean }

// ===== CONSTANTS =============================================================
/** Direction across, and the arrow that shows both. */
const AXES: Record<ResizeDirection, { across: ResizeDirection; both: string }> =
  {
    e: { across: 'w', both: 'ew' },
    n: { across: 's', both: 'ns' },
    ne: { across: 'sw', both: 'nesw' },
    nw: { across: 'se', both: 'nwse' },
    s: { across: 'n', both: 'ns' },
    se: { across: 'nw', both: 'nwse' },
    sw: { across: 'ne', both: 'nesw' },
    w: { across: 'e', both: 'ew' },
  }

// ===== FUNCTION ==============================================================
/**
 * Cursor over a handle: both arrows, at a limit only the one that still
 * changes something.
 * @param direction Edge or corner the handle sits at.
 * @param room Whether it can still move outwards and inwards.
 * @returns CSS cursor, e.g. `e-resize` for the right edge of a panel at its
 *   smallest width.
 */
export function getResizeCursor(
  direction: ResizeDirection,
  { canGrow, canShrink }: ResizeRoom,
): string {
  const { across, both } = AXES[direction]
  if (canGrow && canShrink) {
    return `${both}-resize`
  }
  if (canGrow || canShrink) {
    return `${canGrow ? direction : across}-resize`
  }
  return 'default'
}
