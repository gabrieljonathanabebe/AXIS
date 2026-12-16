import type { OptionItem } from '@/shared/ui/primitives/optionItem'

/**
 * One choice of a list, e.g. a font or a whole sort order. Auto is the
 * choice with the value `null`. The choices may depend on the context,
 * e.g. the placements a chart type offers for its data labels.
 */
export type SelectControlForm<TValue, TContext> = {
  kind: 'select'
  options: OptionItem<TValue>[] | ((context: TContext) => OptionItem<TValue>[])
}
