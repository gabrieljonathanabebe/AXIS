import { SquareSquare, SquareStack } from 'lucide-react'

import { getColorCss } from './color'
import { DEFAULT_SHADOW, SHADOW_GROUP_FORM } from './shadow'

import type { GroupForm } from '@/shared/ui/form/Group'
import type { OptionItem } from '@/shared/ui/primitives/optionItem'
import type { Shadow } from './shadow'

// ===== TYPES =================================================================
/**
 * One shadow of a surface: `drop` falls behind it, `inner` inside its
 * edge, e.g. a light rim. A surface has a list of them, the first on top.
 */
export type SurfaceShadow = Shadow & { type: 'drop' | 'inner' }

// ===== CONSTANTS =============================================================
/** Inner shadow a new one starts with: a faint light edge at the top. */
export const DEFAULT_INNER_SHADOW: Shadow = {
  blur: 0,
  color: { hex: '#FFFFFF', opacity: 0.08 },
  offsetX: 0,
  offsetY: 1,
}

/** The types of a shadow with their icons. */
export const SURFACE_SHADOW_OPTIONS: OptionItem<SurfaceShadow['type']>[] = [
  { icon: SquareStack, label: 'Drop', value: 'drop' },
  { icon: SquareSquare, label: 'Inner', value: 'inner' },
]

// ===== FUNCTIONS =============================================================
/**
 * Creates a shadow of one type with its default values.
 * @param type Type to create, e.g. `drop` by the plus of the list.
 * @returns The new shadow.
 */
export function createSurfaceShadow(
  type: SurfaceShadow['type'],
): SurfaceShadow {
  return { ...(type === 'inner' ? DEFAULT_INNER_SHADOW : DEFAULT_SHADOW), type }
}

/**
 * Turns shadows into a CSS box-shadow list, the first on top, as in CSS.
 * @param shadows Shadows of a surface.
 * @returns A box-shadow value, or `none` without shadows.
 */
export function getShadowsCss(shadows: SurfaceShadow[]): string {
  if (shadows.length === 0) {
    return 'none'
  }
  return shadows
    .map(({ blur, color, offsetX, offsetY, type }) => {
      const inset = type === 'inner' ? 'inset ' : ''
      return `${inset}${offsetX}px ${offsetY}px ${blur}px ${getColorCss(color)}`
    })
    .join(', ')
}

// ===== FORM ==================================================================
/** Edits a shadow of a surface; it may be softer than that of a mark. */
export const SURFACE_SHADOW_GROUP_FORM: GroupForm<SurfaceShadow> = {
  controls: {
    ...SHADOW_GROUP_FORM.controls,
    blur: { kind: 'slider', label: 'Blur', max: 64, min: 0, unit: 'px' },
    type: {
      kind: 'segmented',
      label: 'Type',
      options: SURFACE_SHADOW_OPTIONS,
    },
  },
  rows: [['type'], ...SHADOW_GROUP_FORM.rows],
}
