import { createPaintColor } from './createPaintColor'

import type {
  LineStyle,
  StrokeAppearance,
  StrokeStyle,
} from '@/legacy/shared/strokeStyle'
import type { PaintColor } from './createPaintColor'

// ===== TYPES =================================================================
/** Border fields of ECharts in the item style of a filled mark. */
type BorderOption = {
  borderColor?: PaintColor
  borderType: LineStyle
  borderWidth: number
}

/** Line fields that gridlines and series lines share. */
type StrokeStyleOption = {
  color?: PaintColor
  opacity: number
  type: LineStyle
  width: number
}

// ===== FUNCTIONS =============================================================
/**
 * Translates a border of the spec into ECharts item style fields. Item
 * styles have no border opacity, so the opacity goes into the colors; a
 * hidden border has no width.
 * @param border Border of one mark, e.g. of a bar or a pie segment.
 * @returns Color or gradient with opacity, dash type and width.
 */
export function createBorderOption(border: StrokeAppearance): BorderOption {
  const { stroke, visible } = border
  return {
    borderColor: createPaintColor(stroke.paint, stroke.opacity),
    borderType: stroke.lineStyle,
    borderWidth: visible ? stroke.width : 0,
  }
}

/**
 * Translates a stroke style of the spec into ECharts line fields; the data
 * color takes the color of its series, solid or in a gradient.
 * @param style Stroke style of one chart element, e.g. gridlines or a line.
 * @param seriesColor Resolved color of the series, for the data color.
 * @returns Color or gradient, opacity, dash type and width for ECharts.
 */
export function createStrokeStyleOption(
  style: StrokeStyle,
  seriesColor?: string,
): StrokeStyleOption {
  return {
    color: createPaintColor(style.paint, 1, seriesColor),
    opacity: style.opacity,
    type: style.lineStyle,
    width: style.width,
  }
}
