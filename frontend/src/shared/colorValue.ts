// ===== TYPES =================================================================
/**
 * Color of a formatted element: a fixed hex color, or the data color of
 * a mark, e.g. its series or palette color ("Data" in the picker).
 * Conditional colors become a further kind without changing these.
 */
export type ColorValue = { color: string; kind: 'custom' } | { kind: 'series' }

// ===== CONSTANTS =============================================================
/** The data color: each mark takes the color of its series. */
export const SERIES_COLOR: ColorValue = { kind: 'series' }

// ===== FUNCTIONS =============================================================
/**
 * Wraps a hex color into a color value of the spec, e.g. a style color.
 * @param color Hex color.
 * @returns A fixed custom color.
 */
export function createColorValue(color: string): ColorValue {
  return { color, kind: 'custom' }
}

/**
 * Tells a color value from any other value of a spec, e.g. while walking
 * a whole appearance.
 * @param value Any value of a spec.
 * @returns True for a color value.
 */
export function isColorValue(value: unknown): value is ColorValue {
  if (typeof value !== 'object' || value === null || !('kind' in value)) {
    return false
  }
  if (value.kind === 'series') {
    return true
  }
  return (
    value.kind === 'custom' &&
    'color' in value &&
    typeof value.color === 'string'
  )
}

/**
 * Turns a color value into CSS for elements rendered as HTML; below full
 * opacity the color is mixed with transparent, e.g. a shadow at 25 %.
 * @param value Color value, e.g. of a title.
 * @param opacity Opacity of the color, from 0 to 1.
 * @param seriesColor CSS color the data color stands for, e.g. in the
 *   swatch of a fade; without, the text color.
 * @returns The color, mixed with transparent below full opacity.
 */
export function getColorCss(
  value: ColorValue,
  opacity = 1,
  seriesColor = 'currentColor',
): string {
  const color = value.kind === 'series' ? seriesColor : value.color
  return opacity < 1
    ? `color-mix(in srgb, ${color} ${opacity * 100}%, transparent)`
    : color
}

/**
 * Brings a hex color into one spelling, e.g. `1e90ff` to `#1E90FF`.
 * @param value Hex color, with or without `#`.
 * @returns Uppercase hex color with `#`.
 */
export function normalizeHex(value: string): string {
  const trimmedValue = value.trim()
  const prefixedValue = trimmedValue.startsWith('#')
    ? trimmedValue
    : `#${trimmedValue}`

  return prefixedValue.toUpperCase()
}

/**
 * Key that two equal color values share, e.g. `#1E90FF` or `series`.
 * @param value Color value, e.g. of a palette entry.
 * @returns Normalized hex color, or the kind of the data color.
 */
export function getColorValueKey(value: ColorValue): string {
  return value.kind === 'series' ? value.kind : normalizeHex(value.color)
}
