import { getPaintsCss } from './fill'
import { MATERIAL_GROUP_FORM } from './material'
import { SHAPE_GROUP_FORM } from './shape'
import { STROKE_GROUP_FORM } from './stroke'
import {
  createSurfaceShadow,
  getShadowsCss,
  SURFACE_SHADOW_GROUP_FORM,
  SURFACE_SHADOW_OPTIONS,
} from './surfaceShadow'

import type { CSSProperties } from 'react'
import type { ListItemSummary } from '@/shared/ui/controls/ListControl'
import type { GroupEntry } from '@/shared/ui/form/Group'
import type { Material } from './material'
import type { Shape } from './shape'
import type { Stroke } from './stroke'
import type { SurfaceShadow } from './surfaceShadow'

// ===== TYPES =================================================================
/**
 * The sheet some content sits on, e.g. a container, a legend or a
 * tooltip. What is null comes from the style.
 */
export type Surface = {
  border: Stroke | null
  material: Material | null
  shadows: SurfaceShadow[] | null
  shape: Shape
}

/** CSS variables of a surface, read by its layers. */
export type SurfaceStyle = CSSProperties & {
  '--surface-backdrop-blur': string
  '--surface-background': string
  '--surface-grain-opacity': number
  '--surface-grain-size': string
  '--surface-inner-shadow': string
  '--surface-radius': string
  '--surface-shadow': string
}

// ===== FUNCTIONS =============================================================
/**
 * CSS variables of a surface for the element that holds its layers; the
 * border is a layer of its own. Resolve the surface first: what is still
 * null is not drawn.
 * @param surface Surface with the values of the style filled in.
 * @returns Variables of background, blur, grain, shadows and radius.
 */
export function getSurfaceStyle(surface: Surface): SurfaceStyle {
  const { material, shape } = surface
  const shadows = surface.shadows ?? []
  return {
    '--surface-backdrop-blur': `${material?.blur ?? 0}px`,
    '--surface-background': getPaintsCss(material ? [material.fill] : []),
    '--surface-grain-opacity': material?.grain.opacity ?? 0,
    '--surface-grain-size': `${material?.grain.size ?? 0}px`,
    '--surface-inner-shadow': getShadowsCss(
      shadows.filter((shadow) => shadow.type === 'inner'),
    ),
    '--surface-radius': `${shape.borderRadius}px`,
    '--surface-shadow': getShadowsCss(
      shadows.filter((shadow) => shadow.type === 'drop'),
    ),
  }
}

/**
 * Sums up a shadow for its row in the list, e.g. "Drop" and "12 px".
 * @param shadow Shadow of the row.
 * @returns Icon and name of its type, and its blur.
 */
function getShadowSummary({ blur, type }: SurfaceShadow): ListItemSummary {
  const option = SURFACE_SHADOW_OPTIONS.find(({ value }) => value === type)
  return {
    detail: `${blur} px`,
    icon: option?.icon,
    label: option?.label ?? type,
  }
}

// ===== FORM ==================================================================
/** The groups of every surface, e.g. of a container or a legend. */
export const SURFACE_GROUP_ENTRIES: GroupEntry<Surface>[] = [
  { form: SHAPE_GROUP_FORM, key: 'shape', title: 'Corner radius' },
  { form: MATERIAL_GROUP_FORM, key: 'material', title: 'Material' },
  { form: STROKE_GROUP_FORM, key: 'border', title: 'Border' },
  {
    form: {
      controls: {
        shadows: {
          createItem: () => createSurfaceShadow('drop'),
          form: SURFACE_SHADOW_GROUP_FORM,
          getSummary: getShadowSummary,
          kind: 'list',
          label: 'Shadows',
          show: 'popover',
        },
      },
      rows: [['shadows']],
    },
    title: 'Shadows',
  },
]
