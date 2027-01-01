import { getShownNumber, NUMBER_UNITS, toStoredNumber } from './numberUnits'

import type { ControlProps } from '@/shared/ui/form/Control'
import type { NumberBounds } from '@/shared/ui/primitives/inputDraft'
import type { NumberUnit } from './numberUnits'

/** What the form of a number says about it, as a field or on a slider. */
type NumberForm = NumberBounds & { unit?: NumberUnit }

/**
 * Prepares a number for its control: value and bounds in the unit it
 * shows, e.g. a stored 0.4 as 40 %, on Auto the value that applies now.
 * @param props Form, values and handler of the control.
 * @returns The shown number, the sign of its unit and its handler.
 */
export function createShownNumber({
  form,
  resolved,
  value,
  onChange,
}: Omit<ControlProps<NumberForm, number>, 'context' | 'isWide'>) {
  const { max, min, step, unit } = form
  const shown = getShownNumber(value ?? resolved, { max, min, step }, unit)

  /**
   * Hands on a changed number as stored, e.g. 40 % → 0.4. Leaving the
   * field without a change hands on nothing, so Auto stays Auto.
   * @param shownValue Number as the control shows it.
   */
  function handleValueChange(shownValue: number): void {
    if (shownValue !== shown.value) {
      onChange(toStoredNumber(shownValue, unit))
    }
  }

  return {
    ...shown,
    suffix: unit ? NUMBER_UNITS[unit].suffix : null,
    onValueChange: handleValueChange,
  }
}
