import { GripVertical } from 'lucide-react'

import NumberInput from '@/shared/ui/primitives/NumberInput'
import { createShownNumber } from './createShownNumber'
import { NUMBER_UNITS } from './numberUnits'
import { useScrub } from './useScrub'

import type { LucideIcon } from 'lucide-react'
import type { ControlProps } from '@/shared/ui/form/Control'
import type { NumberBounds } from '@/shared/ui/primitives/inputDraft'
import type { NumberUnit } from './numberUnits'

// ===== TYPES =================================================================
/**
 * Number with a unit and bounds, e.g. the width of a border in px. The
 * icon in front is the handle to scrub it; without one a neutral grip.
 */
export type NumberControlForm = NumberBounds & {
  icon?: LucideIcon
  kind: 'number'
  unit?: NumberUnit
}

// ===== CONSTANTS =============================================================
/** Way of the pointer for one step, in pixels. */
const PIXELS_PER_STEP = 6

// ===== COMPONENT =============================================================
/**
 * Number field with its icon as the handle: dragging it sideways steps the
 * value, typing and the arrow keys go to the number. The field shows the
 * value in its unit, e.g. a stored 0.4 as 40 %; a degree without an icon
 * shows an arrow turned by the angle.
 * @param props Form with label, bounds and unit, value and handler.
 */
function NumberControl(props: ControlProps<NumberControlForm, number>) {
  const { form, resolved, value } = props
  const { icon: Icon, label, unit } = form
  const shown = createShownNumber(props)
  const renderUnitIcon = unit && NUMBER_UNITS[unit].renderIcon
  const scrubHandlers = useScrub({
    bounds: shown.bounds,
    pixelsPerStep: PIXELS_PER_STEP,
    startValue: shown.value ?? 0,
    onValueChange: shown.onValueChange,
  })

  return (
    <div className="number-control control-frame pill">
      <span
        {...scrubHandlers}
        className="number-control-handle"
        tabIndex={-1}
        title={label}
      >
        {Icon ? (
          <Icon size={14} />
        ) : (
          (renderUnitIcon?.(value ?? resolved ?? 0) ?? (
            <GripVertical size={14} />
          ))
        )}
      </span>
      <NumberInput
        {...shown.bounds}
        label={label}
        value={shown.value}
        onValueChange={shown.onValueChange}
      />
      {shown.suffix ? (
        <span className="number-control-unit">{shown.suffix}</span>
      ) : null}
    </div>
  )
}

export default NumberControl
