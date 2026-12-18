import type { ComponentType } from 'react'
import type { OptionItem } from '@/shared/ui/primitives/optionItem'

/**
 * One choice with a large preview, e.g. the style of a dashboard. The
 * values are whole blocks, so `getKey` tells which one is active, e.g. by
 * the id of a style; a loaded file holds a copy, not the same object.
 */
export type GalleryControlForm<TValue> = {
  Preview: ComponentType<{ value: TValue }>
  getKey: (value: TValue) => string
  kind: 'gallery'
  options: OptionItem<TValue>[]
}
