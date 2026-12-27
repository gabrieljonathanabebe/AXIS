// ===== TYPES =================================================================
/**
 * Color of a text or a shadow. `hex` null is the color that follows from the
 * place: the data color on marks, the color of the style elsewhere.
 * Opacity runs from 0 to 1.
 */
export type Color = { hex: string | null; opacity: number }

// ===== FUNCTIONS =============================================================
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
 * Gives a color without hex the color of its place; its own color stays.
 * @param color Color as stored.
 * @param hex Color of the place, e.g. the muted text of the style.
 * @returns The color with a hex value.
 */
export function fillColor(color: Color, hex: string): Color {
  return { ...color, hex: color.hex ?? hex }
}

/**
 * Reads the red, green and blue channel of a hex color, e.g. `#F80` or
 * `#FF8800` → 255, 136 and 0.
 * @param hex Hex color, short or long, with or without `#`.
 * @returns The three channels from 0 to 255.
 */
function getHexChannels(hex: string): number[] {
  const digits = normalizeHex(hex).slice(1)
  const longDigits =
    digits.length === 3
      ? [...digits].map((digit) => digit + digit).join('')
      : digits
  return [0, 2, 4].map((start) => {
    return parseInt(longDigits.slice(start, start + 2), 16)
  })
}

/**
 * Turns a color into CSS for what is rendered as HTML; below full
 * opacity it is mixed with transparent, e.g. a shadow at 25 %.
 * @param color Color of the model, e.g. of a title.
 * @param autoColor CSS color that stands in for `hex` null, e.g. the
 *   series color in a swatch; without, the text color.
 * @returns The CSS color.
 */
export function getColorCss(color: Color, autoColor = 'currentColor'): string {
  const { hex, opacity } = color
  const solidColor = hex ?? autoColor
  return opacity < 1
    ? `color-mix(in srgb, ${solidColor} ${opacity * 100}%, transparent)`
    : solidColor
}

/**
 * Mixes two colors, e.g. red and blue half and half → `#800080`. A color
 * without a hex value cannot be mixed, so next to it the nearer of the
 * two wins; the opacity is mixed in any case.
 * @param first Color at share 0.
 * @param second Color at share 1.
 * @param share Way from the first to the second color, from 0 to 1.
 * @returns The mixed color.
 */
export function mixColors(first: Color, second: Color, share: number): Color {
  const opacity = first.opacity + (second.opacity - first.opacity) * share
  if (first.hex === null || second.hex === null) {
    return { hex: share < 0.5 ? first.hex : second.hex, opacity }
  }
  const secondChannels = getHexChannels(second.hex)
  const mixedDigits = getHexChannels(first.hex).map((channel, index) => {
    const mixed = channel + (secondChannels[index] - channel) * share
    return Math.round(mixed).toString(16).padStart(2, '0')
  })
  return { hex: normalizeHex(mixedDigits.join('')), opacity }
}

/**
 * Key that two equal colors share, e.g. `#1E90FF 1` or `auto 0.5`.
 * @param color Color, e.g. of a swatch.
 * @returns Normalized hex value or `auto`, and the opacity.
 */
export function getColorKey({ hex, opacity }: Color): string {
  return `${hex === null ? 'auto' : normalizeHex(hex)} ${opacity}`
}
