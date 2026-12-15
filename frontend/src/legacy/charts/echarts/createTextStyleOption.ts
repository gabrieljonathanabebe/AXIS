import { FONT_WEIGHT_VALUES } from '@/legacy/shared/textStyle'
import { resolveColor } from './resolveColor'

import type { FontStyle, TextStyle } from '@/legacy/shared/textStyle'

// ===== TYPES =================================================================
/** Text fields that axis names and labels, legend and series labels share. */
type TextStyleOption = {
  color: string
  fontSize: number
  fontStyle: FontStyle
  fontWeight: number
}

// ===== FUNCTION ==============================================================
/**
 * Translates a text style of the spec into ECharts text fields.
 * @param style Text style of one chart element.
 * @returns Color, size, slant and numeric weight for ECharts.
 */
export function createTextStyleOption(
  style: Omit<TextStyle, 'textAlign'>,
): TextStyleOption {
  return {
    color: resolveColor(style.color),
    fontSize: style.fontSize,
    fontStyle: style.fontStyle,
    fontWeight: FONT_WEIGHT_VALUES[style.fontWeight],
  }
}
