import { FONT_FACES } from '@/shared/blocks/textStyle'
import { createColor } from './createColor'

import type { TextStyle } from '@/shared/blocks/textStyle'

// ===== TYPES =================================================================
/** Text fields that axis names and labels, legend and series labels share. */
type TextStyleOption = {
  color?: string
  fontSize: number
  fontStyle: 'italic' | 'normal'
  fontWeight: number
}

// ===== FUNCTION ==============================================================
/**
 * Translates a text style into ECharts text fields, e.g. `bold-italic` →
 * weight 700, italic.
 * @param style Text style of one chart element.
 * @returns Color, size, slant and numeric weight for ECharts.
 */
export function createTextStyleOption(style: TextStyle): TextStyleOption {
  const { fontStyle, fontWeight } = FONT_FACES[style.fontFace]
  return {
    color: createColor(style.color),
    fontSize: style.fontSize,
    fontStyle,
    fontWeight,
  }
}
