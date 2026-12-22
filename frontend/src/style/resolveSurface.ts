import type { Surface } from '@/shared/blocks/surface'
import type { ResolvedStyle } from './resolveStyle'
import type { SurfacePlace } from './styleSurfaces'

/**
 * Fills in what a surface leaves to the style; a value of its own wins,
 * e.g. a red border stays red when the style changes.
 * @param surface Surface as stored, null where it follows the style.
 * @param place Where the surface is, e.g. a legend.
 * @param style Resolved style of the dashboard.
 * @returns The surface without null, ready to draw.
 */
export function resolveSurface(
  surface: Surface,
  place: SurfacePlace,
  style: ResolvedStyle,
): Surface {
  const { border, material, shadows } = style.surfaces[place]
  return {
    border: surface.border ?? border,
    material: surface.material ?? material,
    shadows: surface.shadows ?? shadows,
    shape: surface.shape,
  }
}
