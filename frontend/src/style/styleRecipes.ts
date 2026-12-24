import { Palette } from 'lucide-react'

import StylePreview from './StylePreview'

import type { RadialShape } from '@/shared/blocks/paint'
import type { SectionForm } from '@/shared/ui/form/Section'
import type { MaterialPreset } from './styleSurfaces'

// ===== TYPES =================================================================
/** Light or dark; decides texts, axes, gridlines, borders and dimming. */
export type ColorScheme = 'dark' | 'light'

/** Light on the page: a radial gradient of one hex color that fades out. */
export type PageGlow = RadialShape & { color: string }

/**
 * The few values a dashboard style is made of and the dashboard stores;
 * `resolveStyle` turns them into all values. Colors are hex colors, the
 * `id` tells which style of the gallery is active.
 */
export type StyleRecipe = {
  accent: string
  id: string
  material: MaterialPreset
  name: string
  page: { base: string; glows: PageGlow[] }
  scheme: ColorScheme
  surface: string
}

/** Hex colors a style gives to the places of a dashboard. */
export type StyleColors = {
  accent: string
  axis: string
  border: string
  gridLine: string
  inactive: string
  text: string
  textMuted: string
}

// ===== RECIPES ===============================================================
/** Default style: neutral dark, solid containers on a graphite page. */
export const GRAPHITE: StyleRecipe = {
  accent: '#D0D5DD',
  id: 'graphite',
  material: 'solid',
  name: 'Graphite',
  page: {
    base: '#141518',
    glows: [],
  },
  scheme: 'dark',
  surface: '#202226',
}

/**
 * Dark and colorful: frosted navy containers over a navy page with a
 * large blue glow behind them and a second one from the bottom right.
 */
const MIDNIGHT: StyleRecipe = {
  accent: '#3D7BFF',
  id: 'midnight',
  material: 'frosted',
  name: 'Midnight',
  page: {
    base: '#0E1846',
    glows: [
      { centerX: 0.62, centerY: 0.55, color: '#2F62FF', radius: 0.7 },
      { centerX: 0.95, centerY: 1.05, color: '#2E7BFF', radius: 0.4 },
    ],
  },
  scheme: 'dark',
  surface: '#060B28',
}

/**
 * Light and neutral: white solid containers with a fine border and a soft
 * shadow on a cool light grey page.
 */
const DAYLIGHT: StyleRecipe = {
  accent: '#344054',
  id: 'daylight',
  material: 'solid',
  name: 'Daylight',
  page: {
    base: '#E4E8EE',
    glows: [],
  },
  scheme: 'light',
  surface: '#FFFFFF',
}

/**
 * Light and playful: frosted white containers over a rosé page with
 * pastel glows of peach, lilac, mint and rose blending into each other.
 */
const BLOOM: StyleRecipe = {
  accent: '#7C5CC4',
  id: 'bloom',
  material: 'frosted',
  name: 'Bloom',
  page: {
    base: '#EADCE6',
    glows: [
      { centerX: 0.05, centerY: 0.08, color: '#FFC4A3', radius: 0.55 },
      { centerX: 0.55, centerY: -0.05, color: '#D4BEFF', radius: 0.55 },
      { centerX: 0.88, centerY: 0.5, color: '#AEEFD8', radius: 0.58 },
      { centerX: 0.35, centerY: 1.05, color: '#FFBFD9', radius: 0.5 },
    ],
  },
  scheme: 'light',
  surface: '#FFFFFF',
}

/**
 * Dark and saturated: glass containers over an indigo page with a
 * violet light from the top and a darker corner at the bottom left.
 */
const INDIGO: StyleRecipe = {
  accent: '#8BE9FF',
  id: 'indigo',
  material: 'glass',
  name: 'Indigo',
  page: {
    base: '#2B1F96',
    glows: [
      { centerX: 0.58, centerY: -0.05, color: '#8452FF', radius: 0.35 },
      { centerX: 0.05, centerY: 1.0, color: '#1E1478', radius: 0.5 },
    ],
  },
  scheme: 'dark',
  surface: '#E8E4FF',
}

/** Styles the gallery offers, in its order. */
export const STYLE_RECIPES: StyleRecipe[] = [
  GRAPHITE,
  MIDNIGHT,
  DAYLIGHT,
  BLOOM,
  INDIGO,
]

// ===== FORM ==================================================================
/** Picks the style of a dashboard; a click on a preview applies it. */
export const STYLE_SECTION_FORM: SectionForm<{ style: StyleRecipe }> = {
  groups: [
    {
      form: {
        controls: {
          style: {
            Preview: StylePreview,
            getKey: ({ id }) => id,
            kind: 'gallery',
            label: 'Style',
            options: STYLE_RECIPES.map((value) => {
              return { label: value.name, value }
            }),
          },
        },
        rows: [['style']],
      },
      title: 'Style',
    },
  ],
  icon: Palette,
  key: 'style',
  title: 'Style',
}
