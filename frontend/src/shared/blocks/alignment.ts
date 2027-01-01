import { AlignCenter, AlignLeft, AlignRight } from 'lucide-react'

import type { OptionItem } from '@/shared/ui/primitives/optionItem'

/**
 * Where something stands along a line: at the start, in the middle or at
 * the end, e.g. a legend along its side or the lines of a title.
 */
export type Alignment = 'start' | 'center' | 'end'

/** Names of the alignments along a side, e.g. of a legend. */
export const ALIGNMENT_LABELS: Record<Alignment, string> = {
  center: 'Center',
  end: 'End',
  start: 'Start',
}

/** The alignments of a text with their icons, e.g. for a title. */
export const ALIGNMENT_OPTIONS: OptionItem<Alignment>[] = [
  { icon: AlignLeft, label: 'Left', value: 'start' },
  { icon: AlignCenter, label: 'Center', value: 'center' },
  { icon: AlignRight, label: 'Right', value: 'end' },
]
