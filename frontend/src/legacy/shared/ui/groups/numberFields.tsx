import NumberControl from '../controls/NumberControl'

import type { ReactNode } from 'react'
import type { NumberUnit } from '@/shared/ui/controls/numberUnits'
import type { NumberBounds } from '@/shared/ui/primitives/inputDraft'

// ===== TYPES =================================================================
/**
 * How one number field of a group shows, a row in the field table of the
 * group, e.g. the gap of a layout.
 */
export type NumberField = NumberBounds & {
  icon: ReactNode
  /** Name in the field label, e.g. "gap" in "Legend gap". */
  name: string
  /** Fixed unit; a field without one takes the unit of the element. */
  unit?: NumberUnit
}

type NumberFieldsParams<TKey extends string> = {
  /** Bounds of the caller over those of the table, e.g. inside the grid. */
  bounds: Partial<Record<TKey, NumberBounds>>
  fields: Record<TKey, NumberField>
  /** Fields of one row, in their order, e.g. `['width', 'height']`. */
  keys: TKey[]
  label: string
  /** Unit of the element, e.g. px of the color scale; grid cells have none. */
  unit?: NumberUnit
  value?: Partial<Record<TKey, number>>
  onChange: (patch: Partial<Record<TKey, number>>) => void
}

// ===== FUNCTIONS =============================================================
/**
 * Controls of one row of number fields from the field table of a group;
 * a field the value lacks is left out, e.g. W | H of a legend layout.
 * @param params Bounds, table, keys of the row, name, unit, value and
 *   handler of the changed field.
 * @returns The controls, empty when the value has none of the fields.
 */
export function renderNumberFields<TKey extends string>({
  bounds,
  fields,
  keys,
  label,
  unit,
  value,
  onChange,
}: NumberFieldsParams<TKey>): ReactNode[] {
  return keys.flatMap((key) => {
    const fieldValue = value?.[key]
    if (fieldValue === undefined) {
      return []
    }
    const field = { ...fields[key], ...bounds[key] }
    return [
      <NumberControl
        icon={field.icon}
        key={key}
        label={`${label} ${field.name}`}
        max={field.max}
        min={field.min}
        step={field.step}
        unit={field.unit ?? unit}
        value={fieldValue}
        onValueChange={(nextValue) => {
          onChange({ [key]: nextValue } as Partial<Record<TKey, number>>)
        }}
      />,
    ]
  })
}
