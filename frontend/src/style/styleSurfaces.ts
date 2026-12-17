import { DEFAULT_GRAIN } from '@/shared/blocks/material'
import { createColorStops, createSolidPaint } from '@/shared/blocks/paint'
import { createSurfaceShadow } from '@/shared/blocks/surfaceShadow'

import type { Material } from '@/shared/blocks/material'
import type { Paint } from '@/shared/blocks/paint'
import type { Shadow } from '@/shared/blocks/shadow'
import type { Stroke } from '@/shared/blocks/stroke'
import type { SurfaceShadow } from '@/shared/blocks/surfaceShadow'
import type { ColorScheme, StyleColors, StyleRecipe } from './styleRecipes'

// ===== TYPES =================================================================
/**
 * How containers are built from the surface color: one plain sheet, a
 * frosted gradient over the page, or glass with a light edge.
 */
export type MaterialPreset = 'solid' | 'frosted' | 'glass'

/** Places that have a surface; a style gives each its own. */
export type SurfacePlace = 'container' | 'legend' | 'tooltip'

/** What a style gives a surface; its shape does not come from the style. */
export type StyleSurface = {
  border: Stroke
  material: Material
  shadows: SurfaceShadow[]
}

// ===== CONSTANTS =============================================================
/** Angle of material gradients: 127° in CSS, light from the top left. */
const MATERIAL_ANGLE = -37

/** Soft shadow that lifts a solid container off a light page. */
const SOFT_SHADOW: SurfaceShadow = {
  blur: 24,
  color: { hex: '#101828', opacity: 0.06 },
  offsetX: 0,
  offsetY: 4,
  type: 'drop',
}

/** Shadows of glass: one at its contact, one for depth, a light rim. */
const GLASS_SHADOWS: SurfaceShadow[] = [
  {
    blur: 2,
    color: { hex: '#000000', opacity: 0.12 },
    offsetX: 0,
    offsetY: 1,
    type: 'drop',
  },
  {
    blur: 40,
    color: { hex: '#000000', opacity: 0.16 },
    offsetX: 0,
    offsetY: 16,
    type: 'drop',
  },
  createSurfaceShadow('inner'),
]

/** What the tooltip takes from the scheme: its veil and its shadow. */
const SCHEME_TOOLTIPS: Record<
  ColorScheme,
  { fillOpacity: number; shadowColor: Shadow['color'] }
> = {
  dark: {
    fillOpacity: 0.7,
    shadowColor: { hex: '#000000', opacity: 0.34 },
  },
  light: {
    fillOpacity: 0.84,
    shadowColor: { hex: '#2F4867', opacity: 0.16 },
  },
}

// ===== HELPERS ===============================================================
/**
 * Creates a gradient of one color along the material angle.
 * @param hex Hex color of every stop.
 * @param stops Opacity and position of each stop.
 * @param opacity Opacity of the whole gradient.
 * @returns A linear paint.
 */
function createMaterialGradient(
  hex: string,
  stops: { opacity: number; position: number }[],
  opacity = 1,
): Paint {
  return {
    angle: MATERIAL_ANGLE,
    kind: 'linear',
    opacity,
    stops: createColorStops(hex, stops),
  }
}

/**
 * Creates a solid border of 1 px.
 * @param paint Paint of the border.
 * @param visible Whether it shows; a hidden one keeps its paint for when
 *   its eye is switched on.
 * @returns The stroke of the border.
 */
function createBorder(paint: Paint, visible = true): Stroke {
  return { lineStyle: 'solid', paint, visible, width: 1 }
}

// ===== CONTAINER =============================================================
/**
 * Solid: one plain sheet and a fine border; on a light page a soft shadow.
 * @param recipe Recipe with scheme and surface color.
 * @param colors Colors of the style.
 * @returns Surface of every container.
 */
function createSolidContainer(
  recipe: StyleRecipe,
  colors: StyleColors,
): StyleSurface {
  return {
    border: createBorder(
      createSolidPaint({ hex: colors.border, opacity: 0.12 }),
    ),
    material: {
      blur: 0,
      fill: createSolidPaint({ hex: recipe.surface, opacity: 1 }),
      grain: DEFAULT_GRAIN,
    },
    shadows: recipe.scheme === 'light' ? [SOFT_SHADOW] : [],
  }
}

/**
 * Frosted: a fading sheet over the blurred glow of the page, with grain;
 * no border, no shadow.
 * @param recipe Recipe with the surface color.
 * @param colors Colors of the style.
 * @returns Surface of every container.
 */
function createFrostedContainer(
  recipe: StyleRecipe,
  colors: StyleColors,
): StyleSurface {
  return {
    border: createBorder(
      createSolidPaint({ hex: colors.border, opacity: 1 }),
      false,
    ),
    material: {
      blur: 40,
      fill: createMaterialGradient(recipe.surface, [
        { opacity: 0.94, position: 0.19 },
        { opacity: 0.59, position: 0.77 },
      ]),
      grain: { ...DEFAULT_GRAIN, opacity: 0.04 },
    },
    shadows: [],
  }
}

/**
 * Glass: a thin sheet over the blurred page, a light edge as gradient
 * border, and shadows for contact, depth and the rim.
 * @param recipe Recipe with the surface color.
 * @returns Surface of every container.
 */
function createGlassContainer(recipe: StyleRecipe): StyleSurface {
  return {
    border: createBorder(
      createMaterialGradient('#FFFFFF', [
        { opacity: 0.35, position: 0 },
        { opacity: 0.06, position: 0.5 },
        { opacity: 0.14, position: 1 },
      ]),
    ),
    material: {
      blur: 32,
      fill: createMaterialGradient(
        recipe.surface,
        [
          { opacity: 0.12, position: 0 },
          { opacity: 0.05, position: 1 },
        ],
        0.7,
      ),
      grain: DEFAULT_GRAIN,
    },
    shadows: GLASS_SHADOWS,
  }
}

/** Builds the container of each material. */
const CONTAINER_BUILDERS: Record<
  MaterialPreset,
  (recipe: StyleRecipe, colors: StyleColors) => StyleSurface
> = {
  frosted: createFrostedContainer,
  glass: createGlassContainer,
  solid: createSolidContainer,
}

// ===== LEGEND AND TOOLTIP ====================================================
/**
 * Legend: no sheet of its own. Its fill has the surface color at opacity
 * 0, so raising the opacity shows a fitting one.
 * @param recipe Recipe with the surface color.
 * @param colors Colors of the style.
 * @returns Surface of every legend.
 */
function createLegend(recipe: StyleRecipe, colors: StyleColors): StyleSurface {
  return {
    border: createBorder(
      createSolidPaint({ hex: colors.border, opacity: 1 }),
      false,
    ),
    material: {
      blur: 0,
      fill: createSolidPaint({ hex: recipe.surface, opacity: 0 }),
      grain: DEFAULT_GRAIN,
    },
    shadows: [],
  }
}

/**
 * Tooltip: a blurred veil the texts of the scheme read on, with a border
 * in the accent. A dark scheme takes the base of the page, which is always
 * dark, since the surface of glass is a light tint; a light scheme takes
 * the surface.
 * @param recipe Recipe with scheme, page and surface color.
 * @param colors Colors of the style.
 * @returns Surface of every tooltip.
 */
function createTooltip(recipe: StyleRecipe, colors: StyleColors): StyleSurface {
  const { fillOpacity, shadowColor } = SCHEME_TOOLTIPS[recipe.scheme]
  const hex = recipe.scheme === 'dark' ? recipe.page.base : recipe.surface
  return {
    border: createBorder(
      createSolidPaint({ hex: colors.accent, opacity: 0.42 }),
    ),
    material: {
      blur: 18,
      fill: createSolidPaint({ hex, opacity: fillOpacity }),
      grain: DEFAULT_GRAIN,
    },
    shadows: [
      {
        blur: 42,
        color: shadowColor,
        offsetX: 0,
        offsetY: 18,
        type: 'drop',
      },
    ],
  }
}

// ===== FUNCTION ==============================================================
/**
 * Builds the surfaces of a style; the detail work of every material lives
 * here once.
 * @param recipe Recipe with material, scheme, page and surface color.
 * @param colors Colors that follow from the scheme and the accent.
 * @returns Material, border and shadows for each place.
 */
export function createStyleSurfaces(
  recipe: StyleRecipe,
  colors: StyleColors,
): Record<SurfacePlace, StyleSurface> {
  return {
    container: CONTAINER_BUILDERS[recipe.material](recipe, colors),
    legend: createLegend(recipe, colors),
    tooltip: createTooltip(recipe, colors),
  }
}
