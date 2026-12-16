import type { OptionItem } from '@/shared/ui/primitives/optionItem'

/** One of a few fixed choices without Auto, e.g. an alignment. */
export type SegmentedControlForm<TValue> = {
  kind: 'segmented'
  options: OptionItem<TValue>[]
}
