import { createColorValue } from '@/shared/colorValue'

import type { ResolvedStyle } from '@/dashboardStyle/types'
import type { Title } from '@/shared/title'
import type { ObjectContainer, ObjectPlace } from './objectBase'

// ===== FUNCTIONS =============================================================
/**
 * Creates the title every new object starts with; it shows the default
 * title and its color comes from the style.
 * @param style Current dashboard style.
 * @returns Visible title without its own text.
 */
export function createDefaultTitle(style: ResolvedStyle): Title {
  return {
    text: null,
    textStyle: {
      color: createColorValue(style.colors.text),
      fontSize: 14,
      fontStyle: 'normal',
      fontWeight: 'medium',
      textAlign: 'start',
    },
    visible: true,
  }
}

/**
 * Creates the container every new object starts with: its place on the
 * grid, background, border and effects from the material of the style,
 * radius and padding fixed.
 * @param style Current dashboard style.
 * @param place Position and size on the grid, in grid cells.
 * @returns Container of a new object.
 */
export function createDefaultContainer(
  style: ResolvedStyle,
  place: ObjectPlace,
): ObjectContainer {
  return {
    ...style.container,
    layout: { ...place.layout, padding: 4 },
    position: place.position,
    shape: { borderRadius: 24 },
  }
}
