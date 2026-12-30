import { getColorCss } from '@/shared/blocks/color'
import { getPaintColor, getPaintCss } from '@/shared/blocks/paint'

import type { CSSProperties } from 'react'
import type { ResolvedStyle } from './resolveStyle'
import type { ColorScheme } from './styleRecipes'

// ===== TYPES =================================================================
/** Color tokens of the app with the values of a style. */
type StyleTokens = CSSProperties & Record<`--color-${string}`, string>

// ===== CONSTANTS =============================================================
/**
 * Blue of what belongs to the editor, e.g. the frame of the active visual:
 * the same in every style, bright or dark enough for its scheme. The
 * themes of the app hold the same two values.
 */
const SELECTION_COLORS: Record<ColorScheme, string> = {
  dark: '#4C9DFF',
  light: '#0A6FD0',
}

// ===== FUNCTION ==============================================================

/**
 * Sets the color tokens of the app anew for everything on the page, so a
 * control looks like the app in the panel and like the style on the page.
 * All values follow from the style, none from the theme of the app; what
 * has no color of its own is a share of one, e.g. hover of the text.
 * @param style Resolved style of the dashboard.
 * @returns CSS variables for the element around the page.
 */
export function styleToTokens(style: ResolvedStyle): StyleTokens {
  const { accent, border, text, textMuted } = style.colors
  const pageColor = getColorCss(
    getPaintColor(style.page[style.page.length - 1]),
  )
  return {
    '--color-accent': accent,
    '--color-accent-hover': accent,
    '--color-accent-soft': getColorCss({ hex: accent, opacity: 0.18 }),
    '--color-background': pageColor,
    '--color-border-accent': getColorCss({ hex: accent, opacity: 0.42 }),
    '--color-border-default': getColorCss({ hex: border, opacity: 0.24 }),
    '--color-border-strong': getColorCss({ hex: border, opacity: 0.32 }),
    '--color-border-subtle': getColorCss({ hex: border, opacity: 0.18 }),
    '--color-selection': SELECTION_COLORS[style.scheme],
    '--color-surface-active': getColorCss({ hex: text, opacity: 0.14 }),
    '--color-surface-default': getColorCss({ hex: text, opacity: 0.07 }),
    '--color-surface-hover': getColorCss({ hex: text, opacity: 0.1 }),
    '--color-surface-overlay': getPaintCss(
      style.surfaces.tooltip.material.fill,
    ),
    '--color-surface-subtle': getColorCss({ hex: text, opacity: 0.03 }),
    '--color-text-inverse': pageColor,
    '--color-text-primary': text,
    '--color-text-secondary': textMuted,
  }
}
