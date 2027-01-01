import { useId } from 'react'

import OptionLabel from '@/shared/ui/display/OptionLabel'

import type { ControlProps } from '@/shared/ui/form/Control'
import type { OptionItem } from '@/shared/ui/primitives/optionItem'

// ===== TYPES =================================================================
/** One of a few fixed choices without Auto, e.g. an alignment. */
export type SegmentedControlForm<TValue> = {
  kind: 'segmented'
  options: OptionItem<TValue>[]
}

// ===== COMPONENT =============================================================
/**
 * Choices side by side in one field, a native radio group: the arrow keys
 * choose, Tab leaves it. Across the row each shows its icon and label, in
 * a pair only its icon, with the label as its tooltip. A click also sets
 * the focus, which Safari leaves out.
 * @param props Form with label and options, value and handler.
 */
function SegmentedControl<TValue>({
  form,
  isWide,
  resolved,
  value,
  onChange,
}: ControlProps<SegmentedControlForm<TValue>, TValue>) {
  const name = useId()
  const chosen = value ?? resolved
  return (
    <div
      aria-label={form.label}
      className="segmented-control control-frame pill"
      role="radiogroup"
    >
      {form.options.map((option) => (
        <label
          className="segmented-control-option"
          title={option.icon && !isWide ? option.label : undefined}
          key={option.label}
        >
          <input
            aria-label={option.label}
            checked={option.value === chosen}
            className="segmented-control-input"
            disabled={option.disabled}
            name={name}
            type="radio"
            onChange={() => onChange(option.value)}
            onClick={(event) => event.currentTarget.focus()}
          />
          <OptionLabel iconOnly={!isWide} option={option} />
        </label>
      ))}
    </div>
  )
}

export default SegmentedControl
