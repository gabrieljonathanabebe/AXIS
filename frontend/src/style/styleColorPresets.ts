import type { ColorPreset } from '@/shared/ui/controls/colorPresets'
import type { ResolvedStyle } from './resolveStyle'

/**
 * Creates the swatch of one style color.
 * @param label Name of the swatch, e.g. "Accent".
 * @param hex Hex color.
 * @returns A swatch at full opacity.
 */
function createPreset(label: string, hex: string): ColorPreset {
  return { label, value: { hex, opacity: 1 } }
}

/**
 * Swatches of the style colors that every color picker offers first:
 * text, muted text, accent and the data colors. Picking one writes the
 * plain value; nothing stays linked to the style.
 * @param style Resolved style of the dashboard.
 * @returns Swatches in the order of the picker.
 */
export function createStyleColorPresets({
  colors,
  palette,
}: ResolvedStyle): ColorPreset[] {
  return [
    createPreset('Text', colors.text),
    createPreset('Muted', colors.textMuted),
    createPreset('Accent', colors.accent),
    ...palette.map((hex, index) => createPreset(`Data ${index + 1}`, hex)),
  ]
}
