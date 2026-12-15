import { useDroppable } from '@dnd-kit/core'
import { Ban } from 'lucide-react'

import { getObjectDefinition } from './objectRegistry'

import type { DataField } from '@/legacy/datasets/types'
import type { ObjectDropSlot } from './object'
import type { ObjectDropTarget, ObjectInstance } from './objectRegistry'

// ===== TYPES =================================================================
type ObjectDropOverlayProps = {
  field: DataField
  object: ObjectInstance
}

type DropSlotBoxProps = {
  field: DataField
  slot: ObjectDropSlot
  target: ObjectDropTarget
}

// ===== COMPONENTS ============================================================
/**
 * One drop slot as a box: its label, a hint when the field is recommended
 * and what the drop would do; a field that does not fit is not taken.
 */
function DropSlotBox({ field, slot, target }: DropSlotBoxProps) {
  const fit = slot.fit ?? 'supported'
  const isInvalid = fit === 'invalid'
  const { isOver, setNodeRef } = useDroppable({
    data: { target },
    disabled: isInvalid,
    id: `${target.objectId}:${target.slot}`,
  })
  const valueText = isInvalid
    ? 'Not compatible'
    : slot.currentFieldName
      ? `Replaces ${slot.currentFieldName}`
      : 'Drop here'
  const className = [
    'object-drop-slot',
    `is-${fit}`,
    slot.currentFieldName ? 'is-filled' : '',
    isOver ? 'is-over' : '',
  ].join(' ')
  return (
    <div
      aria-disabled={isInvalid}
      aria-label={`Drop ${field.name} to set ${slot.label}`}
      className={className}
      ref={setNodeRef}
    >
      <span className="object-drop-slot-header">
        <span className="object-drop-slot-label">{slot.label}</span>
        {fit === 'recommended' ? (
          <span className="object-drop-slot-hint">Recommended</span>
        ) : null}
      </span>
      <span className="object-drop-slot-value">
        {isInvalid ? <Ban size={14} /> : null}
        {valueText}
      </span>
    </div>
  )
}

/**
 * Layer over an object while a field is dragged: one box per drop slot
 * from the blueprint of its kind, e.g. X and Y of a bar chart or the value
 * of a card; it dims the content behind it.
 */
function ObjectDropOverlay({ field, object }: ObjectDropOverlayProps) {
  const { getDropSlots } = getObjectDefinition(object.kind)
  return (
    <div className="object-drop-overlay">
      {getDropSlots(object, field).map((slot) => (
        <DropSlotBox
          field={field}
          key={slot.key}
          slot={slot}
          target={{ kind: object.kind, objectId: object.id, slot: slot.key }}
        />
      ))}
    </div>
  )
}

export default ObjectDropOverlay
