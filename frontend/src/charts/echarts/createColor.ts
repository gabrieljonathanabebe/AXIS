import { color } from 'echarts'

import type { Color } from '@/shared/blocks/color'

// ===== CONSTANTS =============================================================
/**
 * Brightness shift per round through a categorical palette: the first round
 * is the palette itself, later rounds lighten (positive) or darken
 * (negative) the same colors. After the last round the shifts repeat.
 */
const PALETTE_ROUND_SHIFTS = [0, 0.4, -0.35, 0.65, -0.55]

// ===== FUNCTIONS =============================================================
/**
 * Turns a color of the model into a color ECharts can draw, with its
 * opacity; without a hex value it takes the data color of its place.
 * @param value Color of one chart element, e.g. a shadow.
 * @param dataColor Color of the series or category, if the place has one.
 * @returns The color, or undefined without hex value and data color, so
 *   ECharts keeps its own.
 */
export function createColor(
  value: Color,
  dataColor?: string,
): string | undefined {
  const hex = value.hex ?? dataColor
  return hex === undefined ? undefined : color.modifyAlpha(hex, value.opacity)
}

/**
 * Picks the color of one category from a palette and extends the palette
 * stably: the first round keeps its colors, every further round shifts
 * them lighter or darker, so adding a category never recolors the others.
 * @param palette Resolved colors of a categorical palette.
 * @param index Position of the category, e.g. of a series or pie segment.
 * @returns The palette color of the category's round.
 */
export function getPaletteColor(palette: string[], index: number): string {
  const baseColor = palette[index % palette.length]
  const round = Math.floor(index / palette.length)
  const shift = PALETTE_ROUND_SHIFTS[round % PALETTE_ROUND_SHIFTS.length]
  if (shift > 0) {
    return color.lift(baseColor, shift)
  }
  if (shift < 0) {
    return color.lerp(-shift, [baseColor, '#000000'])
  }
  return baseColor
}
