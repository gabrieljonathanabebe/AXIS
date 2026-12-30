import { useDraggable } from '@dnd-kit/core'

import { getResizeCursor } from '@/shared/ui/display/getResizeCursor'
import { getResizeRoom } from '@/visuals/place'

import type { Place } from '@/shared/blocks/place'
import type { Size } from '@/shared/blocks/size'
import type { ResizeDirection } from '@/shared/ui/display/getResizeCursor'
import type { DragPayload } from './EditorDnd'

// ===== TYPES =================================================================
type VisualHandlesProps = { id: string; minSize: Size; place: Place }

type HandleProps = VisualHandlesProps & { direction: ResizeDirection }

// ===== CONSTANTS =============================================================
/** The corners come last, so they lie over the ends of the edges. */
const DIRECTIONS: ResizeDirection[] = [
  'n',
  'e',
  's',
  'w',
  'ne',
  'se',
  'sw',
  'nw',
]

// ===== COMPONENTS ============================================================
/** One edge or corner to drag; only the corners show. */
function Handle({ direction, id, minSize, place }: HandleProps) {
  const payload: DragPayload = { id, mode: direction }
  const { listeners, setNodeRef } = useDraggable({
    data: payload,
    id: `${id}:${direction}`,
  })
  const room = getResizeRoom(place, direction, minSize)
  return (
    <div
      {...listeners}
      className={`visual-handle is-${direction}`}
      ref={setNodeRef}
      style={{ cursor: getResizeCursor(direction, room) }}
    />
  )
}

/**
 * Edges and corners that resize the active visual. They are for the
 * pointer only; the keyboard resizes with Shift and the arrow keys.
 * @param props The visual, its smallest size and its place, during a drag
 *   the new one.
 */
function VisualHandles(props: VisualHandlesProps) {
  return (
    <div aria-hidden="true">
      {DIRECTIONS.map((direction) => (
        <Handle key={direction} {...props} direction={direction} />
      ))}
    </div>
  )
}

export default VisualHandles
