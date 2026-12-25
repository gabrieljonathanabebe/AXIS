import { createPaintColor } from './createPaintColor'

import type { Fill } from '@/shared/blocks/fill'
import type { PaintColor } from './createPaintColor'

/** Fill fields of ECharts, e.g. an area style or the item style of points. */
type FillOption = {
  color?: PaintColor
  opacity: number
}

// ===== FUNCTION ==============================================================
/**
 * Translates a fill into ECharts fields; the data color takes the color
 * of its series, solid or in a gradient. A hidden fill is transparent,
 * e.g. bars with only a border.
 * @param fill Fill of one chart element, e.g. the area below a line.
 * @param seriesColor Resolved color of the series, for the data color.
 * @returns Color or gradient and opacity for ECharts.
 */
export function createFillOption(fill: Fill, seriesColor?: string): FillOption {
  return {
    color: createPaintColor(fill.paint, seriesColor),
    opacity: fill.visible ? 1 : 0,
  }
}
