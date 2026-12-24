import { LetterX, LetterY } from '@/shared/pathIcons'

import type { GroupForm } from '@/shared/ui/form/Group'

/** Place on the grid, in cells from the top left corner. */
export type Position = { x: number; y: number }

/** Edits a position; its upper bounds come from the place on the grid. */
export const POSITION_GROUP_FORM: GroupForm<Position> = {
  controls: {
    x: { icon: LetterX, kind: 'number', label: 'X position', min: 0 },
    y: { icon: LetterY, kind: 'number', label: 'Y position', min: 0 },
  },
  rows: [{ keys: ['x', 'y'], label: 'Position' }],
}
