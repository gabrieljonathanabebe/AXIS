import { SquareRoundCorner, UnfoldHorizontal } from 'lucide-react'

import type { GroupForm } from '@/shared/ui/form/Group'

// ===== TYPES =================================================================
/** Shape of the bars: the radius of their corners and their width, in px. */
export type BarShape = { borderRadius: number; width: number }

// ===== FORM ==================================================================
/** Edits the shape of the bars in one row: width, then corner radius. */
export const BAR_SHAPE_GROUP_FORM: GroupForm<BarShape> = {
  controls: {
    borderRadius: {
      icon: SquareRoundCorner,
      kind: 'number',
      label: 'Corner radius',
      max: 24,
      min: 0,
      unit: 'px',
    },
    width: {
      icon: UnfoldHorizontal,
      kind: 'number',
      label: 'Width',
      max: 64,
      min: 8,
      step: 2,
      unit: 'px',
    },
  },
  rows: [['width', 'borderRadius']],
}
