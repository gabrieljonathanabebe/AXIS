import type { OptionItem } from '@/shared/ui/primitives/optionItem'

/**
 * One choice of a list, e.g. a font or a whole sort order. Auto is the
 * choice with the value `null`. The choices may depend on the context,
 * e.g. the placements a chart type offers for its data labels. When the
 * values are whole blocks, `getKey` tells which one is active; plain
 * values the select compares by itself.
 */
export type SelectControlForm<TValue, TContext> = {
  getKey?: (value: TValue) => string
  kind: 'select'
  options: OptionItem<TValue>[] | ((context: TContext) => OptionItem<TValue>[])
}
