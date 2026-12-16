import type { ReactNode } from 'react'
import type { OptionItem } from '@/shared/ui/primitives/optionItem'

/** One choice with a large preview, e.g. the style of a dashboard. */
export type GalleryControlForm<TValue, TContext> = {
  kind: 'gallery'
  options: OptionItem<TValue>[]
  renderPreview: (value: TValue, context: TContext) => ReactNode
}
