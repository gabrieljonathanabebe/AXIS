import { use, useId } from 'react'

import IconButton from '@/shared/ui/primitives/IconButton'
import { ClosePopover } from '@/shared/ui/primitives/popoverContext'
import { getVisualDefinition, visualDefinitions } from './registry'

import type { Visual, VisualKind } from './visual'

// ===== TYPES =================================================================
type PickHandler = (kind: VisualKind, type: Visual['type']) => void

type VisualPickerProps = { onPick: PickHandler }

type KindGroupProps = { kind: VisualKind; onPick: PickHandler }

// ===== CONSTANTS =============================================================
const VISUAL_KINDS = Object.keys(visualDefinitions) as VisualKind[]

// ===== COMPONENTS ============================================================
/** The types of one kind under its name, e.g. bar and line under Charts. */
function KindGroup({ kind, onPick }: KindGroupProps) {
  const titleId = useId()
  const closePopover = use(ClosePopover)
  const { pluralLabel, types } = getVisualDefinition(kind)
  return (
    <div aria-labelledby={titleId} role="group">
      <div className="visual-picker-title" id={titleId}>
        {pluralLabel}
      </div>
      <div className="visual-picker-types">
        {(Object.keys(types) as Visual['type'][]).map((type) => {
          const { icon: Icon, label } = types[type]
          return (
            <IconButton
              key={type}
              label={label}
              variant="ghost"
              onClick={() => {
                onPick(kind, type)
                closePopover()
              }}
            >
              <Icon size={20} />
            </IconButton>
          )
        })}
      </div>
    </div>
  )
}

/**
 * Lists every type of visual by kind, straight from the blueprints; a new
 * type shows up by itself. A pick closes the popover around it.
 * @param props Handler of a pick.
 */
function VisualPicker({ onPick }: VisualPickerProps) {
  return (
    <div className="visual-picker">
      {VISUAL_KINDS.map((kind) => (
        <KindGroup key={kind} kind={kind} onPick={onPick} />
      ))}
    </div>
  )
}

export default VisualPicker
