import { expect, test } from 'vitest'

import { DEFAULT_SHAPE } from '@/shared/blocks/shape'
import { resolveStyle } from './resolveStyle'
import { resolveSurface } from './resolveSurface'
import { GRAPHITE, STYLE_RECIPES } from './styleRecipes'

import type { Surface } from '@/shared/blocks/surface'
import type { SurfacePlace } from './styleSurfaces'

/** Surface of a new visual: everything follows the style. */
const NEW_SURFACE: Surface = {
  border: null,
  material: null,
  shadows: null,
  shape: DEFAULT_SHAPE,
}

const PLACES: SurfacePlace[] = ['container', 'legend', 'tooltip']

test.each(STYLE_RECIPES)('leaves no null in a surface: $name', (recipe) => {
  const style = resolveStyle(recipe)
  const surfaces = PLACES.map((place) => {
    return resolveSurface(NEW_SURFACE, place, style)
  })
  expect(JSON.stringify(surfaces)).not.toContain('null')
})

test('keeps what a surface sets itself, also an empty list', () => {
  const style = resolveStyle(GRAPHITE)
  const border = { ...style.surfaces.tooltip.border, width: 3 }
  const surface = { ...NEW_SURFACE, border, shadows: [] }
  const resolved = resolveSurface(surface, 'tooltip', style)
  expect(resolved.border).toBe(border)
  expect(resolved.shadows).toEqual([])
  expect(resolved.material).toBe(style.surfaces.tooltip.material)
})
