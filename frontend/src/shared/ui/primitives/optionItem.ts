import type { LucideIcon } from 'lucide-react'

// ===== TYPES =================================================================
/** Values that compare by themselves, unlike a block, which needs a key. */
export type Primitive = string | number | boolean

/**
 * One choice of a select or segmented control; some controls show its
 * icon. The value is of any type, e.g. a text, yes or no, or a whole block.
 */
export type OptionItem<TValue> = {
  disabled?: boolean
  icon?: LucideIcon
  label: string
  /** Submenu of the choice, e.g. the currencies; `value` is its default. */
  options?: OptionItem<TValue>[]
  /** Shorter text for the select button, e.g. "Circle" for "Auto (Circle)". */
  shortLabel?: string
  value: TValue
}

// ===== FUNCTIONS =============================================================
/**
 * Creates Auto with the icon and name of what it resolves to: the button
 * shows "Circle" muted, the menu "Auto (Circle)" (6.6). Without a match
 * it is a plain "Auto". Only for plain values: a block would never match.
 * @param options Choices of the select, compared by value.
 * @param resolved Value that Auto stands for right now.
 * @returns The option with the value null, e.g. for the legend symbol.
 */
export function createAutoOption<TValue extends Primitive>(
  options: OptionItem<TValue>[],
  resolved: TValue | null,
): OptionItem<TValue | null> {
  const option = options.find(({ value }) => value === resolved)
  if (option === undefined) {
    return { label: 'Auto', value: null }
  }
  return {
    icon: option.icon,
    label: `Auto (${option.label})`,
    shortLabel: option.label,
    value: null,
  }
}
