import { SquareRoundCorner } from 'lucide-react'

import type { GroupForm } from '@/shared/ui/form/Group'

/** Outline of a box: the radius of its corners, in pixels. */
export type Shape = { borderRadius: number }

/** Shape of a new container; it does not come from the style. */
export const DEFAULT_SHAPE: Shape = { borderRadius: 24 }

/** Edits a shape on one wide slider. */
export const SHAPE_GROUP_FORM: GroupForm<Shape> = {
  controls: {
    borderRadius: {
      icon: SquareRoundCorner,
      kind: 'slider',
      label: 'Corner radius',
      max: 32,
      min: 0,
      step: 2,
      unit: 'px',
    },
  },
  rows: [['borderRadius']],
}
