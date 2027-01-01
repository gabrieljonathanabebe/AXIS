import { CircleDashed } from 'lucide-react'

import { LetterX, LetterY } from '@/shared/pathIcons'

import type { GroupForm } from '@/shared/ui/form/Group'
import type { Color } from './color'

/**
 * Offset, blurred copy of a shape behind it, like a drop shadow in Figma.
 * Marks and surfaces share it.
 */
export type Shadow = {
  blur: number
  color: Color
  offsetX: number
  offsetY: number
}

/** Soft shadow a new one starts with; reaches 16 px below the shape. */
export const DEFAULT_SHADOW: Shadow = {
  blur: 12,
  color: { hex: '#000000', opacity: 0.25 },
  offsetX: 0,
  offsetY: 4,
}

/** Edits a shadow: where it falls, how soft it is, then its color. */
export const SHADOW_GROUP_FORM = {
  controls: {
    blur: {
      icon: CircleDashed,
      kind: 'slider',
      label: 'Blur',
      max: 40,
      min: 0,
      unit: 'px',
    },
    color: { kind: 'color', label: 'Color' },
    offsetX: {
      icon: LetterX,
      kind: 'number',
      label: 'X offset',
      max: 40,
      min: -40,
      unit: 'px',
    },
    offsetY: {
      icon: LetterY,
      kind: 'number',
      label: 'Y offset',
      max: 40,
      min: -40,
      unit: 'px',
    },
  },
  rows: [
    { keys: ['offsetX', 'offsetY'], label: 'Offset' },
    ['blur'],
    ['color'],
  ],
} satisfies GroupForm<Shadow>
