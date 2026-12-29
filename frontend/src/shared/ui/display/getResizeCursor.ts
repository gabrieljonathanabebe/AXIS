/** Directions a handle can still move in. */
type ResizeRoom = { left: boolean; right: boolean }

/**
 * Cursor over a handle that is dragged sideways: both arrows, at a limit
 * only the one that still changes something.
 * @param room Directions the handle can still move in.
 * @returns CSS cursor, e.g. `e-resize` for a panel at its smallest width.
 */
export function getResizeCursor({ left, right }: ResizeRoom) {
  if (left && right) {
    return 'ew-resize'
  }
  return right ? 'e-resize' : 'w-resize'
}
