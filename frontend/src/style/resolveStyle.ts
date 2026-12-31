import { createColorStops, createSolidPaint } from '@/shared/blocks/paint'
import { createStyleSurfaces } from './styleSurfaces'

import type { Paint } from '@/shared/blocks/paint'
import type {
  ColorScheme,
  PageGlow,
  StyleColors,
  StyleRecipe,
} from './styleRecipes'
import type { StyleSurface, SurfacePlace } from './styleSurfaces'

// ===== TYPES =================================================================
/**
 * All values that follow from a recipe; computed when needed, never
 * stored. `page` is the background, the top paint first.
 */
export type ResolvedStyle = {
  colors: StyleColors
  dimmedOpacity: number
  page: Paint[]
  palette: string[]
  scheme: ColorScheme
  surfaces: Record<SurfacePlace, StyleSurface>
}

// ===== CONSTANTS =============================================================
/** Colors each scheme gives texts, axes, gridlines and borders. */
const SCHEME_COLORS: Record<ColorScheme, Omit<StyleColors, 'accent'>> = {
  dark: {
    axis: '#94A3B8',
    border: '#94A3B8',
    gridLine: '#E2E8F0',
    inactive: '#8B95A7',
    text: '#DFE3EA',
    textMuted: '#A7AFBD',
  },
  light: {
    axis: '#64748B',
    border: '#64748B',
    gridLine: '#334155',
    inactive: '#98A2B3',
    text: '#27303F',
    textMuted: '#667085',
  },
}

/**
 * Shared data palette, led by teal so data never looks like the blue
 * accent of the app; checked for color blindness on each scheme.
 */
const DATA_PALETTES: Record<ColorScheme, string[]> = {
  dark: ['#199E8A', '#D95926', '#8F80EC', '#C98500', '#D55181'],
  light: ['#199E8A', '#D95926', '#8F80EC', '#B57800', '#D55181'],
}

/** Opacity of marks outside the data selection. */
const DIMMED_OPACITIES: Record<ColorScheme, number> = {
  dark: 0.2,
  light: 0.25,
}

// ===== HELPERS ===============================================================
/**
 * Turns a glow into a paint of the page: a radial gradient of its color
 * that fades out toward its radius.
 * @param glow Color, center and size of the glow.
 * @returns A radial paint.
 */
function createGlowPaint({ color, ...shape }: PageGlow): Paint {
  return {
    ...shape,
    kind: 'radial',
    opacity: 1,
    stops: createColorStops(color, [
      { opacity: 1, position: 0 },
      { opacity: 0, position: 1 },
    ]),
  }
}

// ===== FUNCTION ==============================================================
/**
 * Turns a recipe into all values of a dashboard style.
 * @param recipe The few values the style is made of.
 * @returns Colors, palette, dimming, page and the surface of each place.
 */
export function resolveStyle(recipe: StyleRecipe): ResolvedStyle {
  const { accent, page, scheme } = recipe
  const colors: StyleColors = { ...SCHEME_COLORS[scheme], accent }
  return {
    colors,
    dimmedOpacity: DIMMED_OPACITIES[scheme],
    page: [
      ...page.glows.map(createGlowPaint),
      createSolidPaint({ hex: page.base, opacity: 1 }),
    ],
    palette: DATA_PALETTES[scheme],
    scheme,
    surfaces: createStyleSurfaces(recipe, colors),
  }
}
