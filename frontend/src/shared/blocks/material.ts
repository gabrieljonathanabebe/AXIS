import { CircleDashed, Scaling, Sparkles } from 'lucide-react'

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
/** Edits the grain in one row of the material. */
const GRAIN_GROUP_FORM: GroupForm<Grain> = {
  controls: {
    opacity: {
      icon: Sparkles,
      kind: 'number',
      label: 'Grain',
      unit: 'fraction',
    },
    size: {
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
