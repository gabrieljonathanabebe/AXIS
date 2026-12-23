import { Fullscreen, Space } from 'lucide-react'

import type { GroupForm } from '@/shared/ui/form/Group'

/**
 * Space inside a box, in pixels: `padding` between its edge and the
 * content, `gap` between the parts, e.g. the entries of a legend.
 */
export type Spacing = { gap: number; padding: number }

/** Spacing of a new container. */
export const DEFAULT_SPACING: Spacing = { gap: 4, padding: 4 }

/** Edits a spacing; a place may set a tighter maximum, e.g. a legend. */
export const SPACING_GROUP_FORM: GroupForm<Spacing> = {
  controls: {
    gap: {
      icon: Space,
      kind: 'number',
      label: 'Gap',
      max: 48,
      min: 0,
      step: 2,
      unit: 'px',
    },
    padding: {
      icon: Fullscreen,
      kind: 'number',
      label: 'Padding',
      max: 64,
      min: 0,
      step: 2,
      unit: 'px',
    },
  },
  rows: [['padding', 'gap']],
}
