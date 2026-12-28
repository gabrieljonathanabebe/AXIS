import { Square } from 'lucide-react'

import { POSITION_GROUP_FORM } from '@/shared/blocks/position'
import { DEFAULT_SHAPE } from '@/shared/blocks/shape'
import { SIZE_GROUP_FORM } from '@/shared/blocks/size'
import { DEFAULT_SPACING, SPACING_GROUP_FORM } from '@/shared/blocks/spacing'
import { SURFACE_GROUP_ENTRIES } from '@/shared/blocks/surface'
import { resolveSurface } from '@/style/resolveSurface'
import { getPlaceBounds } from './place'

import type { Place } from '@/shared/blocks/place'
import type { SectionForm } from '@/shared/ui/form/Section'
import type { ResolvedStyle } from '@/style/resolveStyle'
import type {
  FormContext,
  VisualContainer,
} from './definition/visualDefinition'
import type { Visual } from './visual'

// ===== FUNCTIONS =============================================================
/**
 * Container of a new visual. Its surface is null and so follows the style.
 * @param place Place in the grid.
 * @returns The container with default spacing and shape.
 */
export function createContainer(place: Place): VisualContainer {
  return {
    ...place,
    border: null,
    material: null,
    shadows: null,
    shape: DEFAULT_SHAPE,
    spacing: DEFAULT_SPACING,
  }
}

/**
 * Fills in what a container leaves to the style; its own values win.
 * @param container Container as stored.
 * @param style Resolved style of the dashboard.
 * @returns The container to draw and to show behind Auto.
 */
export function resolveContainer(
  container: VisualContainer,
  style: ResolvedStyle,
): VisualContainer {
  return { ...container, ...resolveSurface(container, 'container', style) }
}

// ===== FORM ==================================================================
/** Edits the container of any visual: its place and room, then its surface. */
export const CONTAINER_SECTION_FORM: SectionForm<
  VisualContainer,
  FormContext<Visual>,
  'container'
> = {
  groups: [
    {
      form: {
        controls: {
          position: { form: POSITION_GROUP_FORM, kind: 'group' },
          size: { form: SIZE_GROUP_FORM, kind: 'group' },
          spacing: { form: SPACING_GROUP_FORM, kind: 'group' },
        },
        rows: [['position'], ['size'], ['spacing']],
      },
      limits: (container, { definition }) => {
        return getPlaceBounds(container, definition.minSize)
      },
      title: 'Layout',
    },
    ...SURFACE_GROUP_ENTRIES,
  ],
  icon: Square,
  key: 'container',
  title: 'Container',
}
