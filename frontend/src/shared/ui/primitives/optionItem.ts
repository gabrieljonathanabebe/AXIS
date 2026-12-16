import type { LucideIcon } from 'lucide-react'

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
  /** Shorter text for the select button, e.g. "Auto" for "Auto · Month". */
  shortLabel?: string
  value: TValue
}
