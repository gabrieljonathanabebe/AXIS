import OptionLabel from '@/shared/ui/display/OptionLabel'
import { findOption } from '@/shared/ui/primitives/optionItem'
import SelectButton from '@/shared/ui/primitives/SelectButton'
import SelectMenu from '@/shared/ui/primitives/SelectMenu'

import type { FunctionComponent, ReactNode } from 'react'
import type { ControlProps } from '@/shared/ui/form/Control'
import type { OptionItem, Primitive } from '@/shared/ui/primitives/optionItem'

// ===== TYPES =================================================================
/**
 * The key of the active choice: required when the values are whole
 * blocks, since a loaded file holds a copy, not the same object; plain
 * values have none.
 */
type KeyForm<TValue> = [NonNullable<TValue>] extends [Primitive]
  ? { getKey?: never }
  : { getKey: (value: TValue) => string }

/**
 * One choice of a list, e.g. a font or a whole sort order. Auto is the
 * choice with the value `null`. The choices may depend on the context,
 * e.g. the placements a chart type offers for its data labels. A
 * `Preview` shows a value next to its label, in the button and in the
 * menu, e.g. the colors of a palette; for Auto it reads the context.
 */
export type SelectControlForm<TValue, TContext> = KeyForm<TValue> & {
  Preview?: FunctionComponent<{ context: TContext; value: TValue }>
  kind: 'select'
  options: OptionItem<TValue>[] | ((context: TContext) => OptionItem<TValue>[])
}

// ===== COMPONENT =============================================================
/**
 * Field with the chosen option, which opens a menu with all of them. On Auto
 * it shows the value that applies, muted; its tooltip says "Auto: Circle".
 * @param props Form with label and options, its context, value and handler.
 */
function SelectControl<TValue, TContext>({
  context,
  form,
  value,
  onChange,
}: ControlProps<SelectControlForm<TValue, TContext>, TValue, TContext>) {
  const { Preview, getKey, label } = form
  const options =
    typeof form.options === 'function' ? form.options(context) : form.options
  const chosen = findOption(options, value as TValue, getKey)
  const isAuto = chosen?.value === null
  const shownLabel = chosen?.shortLabel ?? chosen?.label ?? ''
  const description =
    isAuto && chosen.shortLabel ? `Auto: ${shownLabel}` : shownLabel

  /**
   * Preview or icon of an option with its label.
   * @param option Option to show, in the field or in the menu.
   */
  function renderOption(option: OptionItem<TValue>): ReactNode {
    return (
      <OptionLabel
        icon={
          Preview ? <Preview context={context} value={option.value} /> : null
        }
        option={option}
      />
    )
  }

  return (
    <SelectMenu
      chosen={chosen}
      label={label}
      options={options}
      renderOption={renderOption}
      renderTrigger={(triggerProps) => (
        <SelectButton
          {...triggerProps}
          isMuted={isAuto}
          label={`${label}, ${description}`}
          title={description}
        >
          {chosen ? renderOption({ ...chosen, label: shownLabel }) : null}
        </SelectButton>
      )}
      onSelect={onChange}
    />
  )
}

export default SelectControl
