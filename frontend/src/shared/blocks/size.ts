import { LetterH, LetterW } from '@/shared/pathIcons'

import type { GroupForm } from '@/shared/ui/form/Group'

/** Size on the grid, in cells. */
export type Size = { height: number; width: number }

/** Edits a size; its other bounds come from the place on the grid. */
export const SIZE_GROUP_FORM: GroupForm<Size> = {
  controls: {
    height: { icon: LetterH, kind: 'number', label: 'Height', min: 1 },
    width: { icon: LetterW, kind: 'number', label: 'Width', min: 1 },
  },
  rows: [{ keys: ['width', 'height'], label: 'Size' }],
}
