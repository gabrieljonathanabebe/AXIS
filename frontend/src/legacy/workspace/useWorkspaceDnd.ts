import { PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import { useState } from 'react'

import { getObjectDefinition } from '@/legacy/objects/objectRegistry'

import type { DragEndEvent, DragStartEvent } from '@dnd-kit/core'
import type { ObjectDropTarget } from '@/legacy/objects/objectRegistry'
import type { ActiveDrag, DragPayload, WorkspaceAction } from './types'

// ===== HELPERS ===============================================================
function getDragPayload(
  event: DragStartEvent | DragEndEvent,
): DragPayload | null {
  return event.active.data.current?.payload ?? null
}

/**
 * Reads the drop slot a drag ended on.
 * @param event End of the drag.
 * @returns Object and slot, or null outside of a slot.
 */
function getDropTarget(event: DragEndEvent): ObjectDropTarget | null {
  return event.over?.data.current?.target ?? null
}

// ===== HOOK ==================================================================
/**
 * Drops fields onto the drop slots of objects, e.g. an encoding of a chart;
 * what a drop does comes from the blueprint of the kind. Moving and
 * resizing objects is handled by ObjectGrid.
 */
export function useWorkspaceDnd(dispatch: (action: WorkspaceAction) => void) {
  const [activeDrag, setActiveDrag] = useState<ActiveDrag>(null)
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 6,
      },
    }),
  )

  function handleDragStart(event: DragStartEvent): void {
    setActiveDrag(getDragPayload(event))
  }

  /** Puts a dropped field on its target. */
  function handleDragEnd(event: DragEndEvent): void {
    const payload = getDragPayload(event)
    const target = getDropTarget(event)
    setActiveDrag(null)
    if (payload?.kind === 'field' && target) {
      const { dropField } = getObjectDefinition(target.kind)
      dispatch({ type: 'object/select', objectId: target.objectId })
      dispatch(dropField(target.objectId, target.slot, payload.field))
    }
  }

  return { activeDrag, handleDragEnd, handleDragStart, sensors }
}
