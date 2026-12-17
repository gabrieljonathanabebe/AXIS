import type { GroupForm } from '@/shared/ui/form/Group'

/** Place on the grid, in cells from the top left corner. */
export type Position = { x: number; y: number }

/** Edits a position; its upper bounds come from the place on the grid. */
export const POSITION_GROUP_FORM: GroupForm<Position> = {
  controls: {
    x: { kind: 'number', label: 'X', min: 0 },
    y: { kind: 'number', label: 'Y', min: 0 },
  },
  rows: [['x', 'y']],
}
