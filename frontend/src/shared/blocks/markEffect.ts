import { SquareStack, Sun } from 'lucide-react'

import { DEFAULT_SHADOW, SHADOW_GROUP_FORM } from './shadow'

import type { GroupForm } from '@/shared/ui/form/Group'
import type { Shadow } from './shadow'

// ===== TYPES =================================================================
/**
 * How a mark stands out from the chart: a shadow, or a glow in the color
 * of the mark. One effect per mark, because ECharts draws one per mark.
 */
export type MarkEffect = { visible: boolean } & (
  ({ kind: 'shadow' } & Shadow) | { blur: number; kind: 'glow' }
)

// ===== FUNCTIONS =============================================================
/**
 * Creates an effect of one kind, e.g. for a new chart or when the panel
 * switches the kind. The eye and the blur of the previous effect stay;
 * the rest starts with its default.
 * @param kind Kind to create.
 * @param previous Effect it replaces, if there is one.
 * @returns The effect of that kind.
 */
export function createMarkEffect(
  kind: MarkEffect['kind'],
  previous?: MarkEffect,
): MarkEffect {
  const { blur = DEFAULT_SHADOW.blur, visible = true } = previous ?? {}
  return kind === 'glow'
    ? { blur, kind, visible }
    : { ...DEFAULT_SHADOW, blur, kind, visible }
}

// ===== FORM ==================================================================
/** Edits an effect: its kind, below it the rows of that kind. */
export const MARK_EFFECT_GROUP_FORM: GroupForm<MarkEffect> = {
  by: 'kind',
  createVariant: createMarkEffect,
  eye: 'visible',
  switch: {
    kind: 'segmented',
    label: 'Type',
    options: [
      { icon: SquareStack, label: 'Shadow', value: 'shadow' },
      { icon: Sun, label: 'Glow', value: 'glow' },
    ],
  },
  variants: {
    glow: {
      controls: {
        blur: { kind: 'slider', label: 'Blur', max: 40, min: 0, unit: 'px' },
      },
      rows: [['blur']],
    },
    shadow: SHADOW_GROUP_FORM,
  },
}
