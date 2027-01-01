import { CircleDashed, Scaling } from 'lucide-react'

import { createPathIcon } from '@/shared/pathIcons'

import type { GroupForm } from '@/shared/ui/form/Group'
import type { Paint } from './paint'

// ===== TYPES =================================================================
/** Fine noise on a sheet; opacity 0 is smooth, the size is in pixels. */
export type Grain = { opacity: number; size: number }

/**
 * What a sheet is made of, e.g. frosted glass: its color, how blurred the
 * view through it is, in pixels, and how rough it is.
 */
export type Material = { blur: number; fill: Paint; grain: Grain }

// ===== CONSTANTS =============================================================
/** A smooth sheet; its size counts once the grain shows. */
export const DEFAULT_GRAIN: Grain = { opacity: 0, size: 100 }

// ===== FORM ==================================================================
/** Scattered dots, like the noise itself. */
const GrainIcon = createPathIcon(
  'grain',
  'M4 5h.01M12 4h.01M20 6h.01M8 11h.01M16 12h.01M4 17h.01M12 18h.01M20 19h.01',
  3,
)

/** Edits the grain in one row; its size has no effect on a smooth sheet. */
const GRAIN_GROUP_FORM: GroupForm<Grain> = {
  controls: {
    opacity: {
      icon: GrainIcon,
      kind: 'number',
      label: 'Grain',
      unit: 'fraction',
    },
    size: {
      dimmed: ({ opacity }) => opacity === 0,
      icon: Scaling,
      kind: 'number',
      label: 'Grain size',
      max: 400,
      min: 20,
      step: 10,
      unit: 'px',
    },
  },
  rows: [['opacity', 'size']],
}

/** Edits a material: its color, then the blur behind it and its grain. */
export const MATERIAL_GROUP_FORM: GroupForm<Material> = {
  controls: {
    blur: {
      icon: CircleDashed,
      kind: 'slider',
      label: 'Blur',
      max: 64,
      min: 0,
      unit: 'px',
    },
    fill: { kind: 'paint', label: 'Fill' },
    grain: { form: GRAIN_GROUP_FORM, kind: 'group' },
  },
  rows: [['fill'], ['blur'], ['grain']],
}
