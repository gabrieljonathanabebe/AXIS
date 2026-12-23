import type { FunctionComponent } from 'react'
import type { OptionItem } from '@/shared/ui/primitives/optionItem'

/** Values a select compares by itself. */
type Primitive = string | number | boolean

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
