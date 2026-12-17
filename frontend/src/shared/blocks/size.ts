import type { GroupForm } from '@/shared/ui/form/Group'

/** Size on the grid, in cells. */
export type Size = { height: number; width: number }

/** Edits a size; its other bounds come from the place on the grid. */
export const SIZE_GROUP_FORM: GroupForm<Size> = {
  controls: {
    height: { kind: 'number', label: 'Height', min: 1 },
    width: { kind: 'number', label: 'Width', min: 1 },
  },
  rows: [['width', 'height']],
}
