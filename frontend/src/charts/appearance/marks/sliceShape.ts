import { Donut } from 'lucide-react'

import type { GroupForm } from '@/shared/ui/form/Group'

// ===== TYPES =================================================================
/** Shape of the slices: the hole of a donut, in percent of its radius. */
export type SliceShape = { innerRadius: number }

// ===== FORM ==================================================================
/** Edits the hole of a donut on one wide slider. */
export const SLICE_SHAPE_GROUP_FORM: GroupForm<SliceShape> = {
  controls: {
    innerRadius: {
      icon: Donut,
      kind: 'slider',
      label: 'Inner radius',
      max: 60,
      min: 20,
      step: 2,
      unit: 'percent',
    },
  },
  rows: [['innerRadius']],
}
