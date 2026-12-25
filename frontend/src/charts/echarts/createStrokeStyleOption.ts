import { createPaintColor } from './createPaintColor'

import type { LineStyle, Stroke } from '@/shared/blocks/stroke'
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
  type: LineStyle
  width: number
}

// ===== FUNCTIONS =============================================================
/**
 * Translates the border of a mark into ECharts item style fields. Item
 * styles have no border opacity, so it is in the colors; a hidden border
 * has no width.
 * @param border Border of one mark, e.g. of a bar or a pie segment.
 * @returns Color or gradient, dash type and width.
 */
export function createBorderOption(border: Stroke): BorderOption {
  return {
    borderColor: createPaintColor(border.paint),
    borderType: border.lineStyle,
    borderWidth: border.visible ? border.width : 0,
  }
}

/**
 * Translates a line into ECharts line fields; the data color takes the
 * color of its series, solid or in a gradient. A hidden line has no width.
 * @param stroke Line of one chart element, e.g. gridlines or a line mark.
 * @param seriesColor Resolved color of the series, for the data color.
 * @returns Color or gradient, dash type and width for ECharts.
 */
export function createStrokeStyleOption(
  stroke: Stroke,
  seriesColor?: string,
): StrokeStyleOption {
  return {
    color: createPaintColor(stroke.paint, seriesColor),
    type: stroke.lineStyle,
    width: stroke.visible ? stroke.width : 0,
  }
}
