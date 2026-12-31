import { GripVertical } from 'lucide-react'

import NumberInput from '@/shared/ui/primitives/NumberInput'
import { getShownNumber, NUMBER_UNITS, toStoredNumber } from './numberUnits'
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
function NumberControl({
  form,
  resolved,
  value: ownValue,
  onChange,
}: ControlProps<NumberControlForm, number>) {
  const value = ownValue ?? resolved
  const { icon: Icon, label, unit } = form
  const { max, min, step } = form
  const shown = getShownNumber(value, { max, min, step }, unit)
  const spec = unit ? NUMBER_UNITS[unit] : null

  /**
   * Hands on a changed number as stored, e.g. 40 % → 0.4. Leaving the
   * field without a change hands on nothing, so Auto stays Auto.
   * @param shownValue Number as the field shows it.
   */
  function handleValueChange(shownValue: number): void {
    if (shownValue !== shown.value) {
      onChange(toStoredNumber(shownValue, unit))
    }
  }

  const scrubHandlers = useScrub({
    bounds: shown.bounds,
    pixelsPerStep: PIXELS_PER_STEP,
    startValue: shown.value ?? 0,
    onValueChange: handleValueChange,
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
          (spec?.renderIcon?.(value ?? 0) ?? <GripVertical size={14} />)
        )}
      </span>
      <NumberInput
        {...shown.bounds}
        label={label}
        value={shown.value}
        onValueChange={handleValueChange}
      />
      {spec ? <span className="number-control-unit">{spec.suffix}</span> : null}
    </div>
  )
}

export default NumberControl
