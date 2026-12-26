import { createPaintColor } from './createPaintColor'

import type { Fill } from '@/shared/blocks/fill'
import type { PaintColor } from './createPaintColor'

/** Fill fields of ECharts, e.g. an area style or the item style of points. */
type FillOption = { color?: PaintColor }

// ===== FUNCTION ==============================================================
/**
 * Translates a fill into ECharts fields; the data color takes the color
 * of its series, solid or in a gradient. A hidden fill is transparent,
 * e.g. bars with only a border. It stays a color, not an opacity, since
 * the opacity of an item style would hide its border too.
 * @param fill Fill of one chart element, e.g. the area below a line.
 * @param seriesColor Resolved color of the series, for the data color.
 * @returns Color or gradient for ECharts.
 */
export function createFillOption(fill: Fill, seriesColor?: string): FillOption {
  return {
    color: fill.visible
      ? createPaintColor(fill.paint, seriesColor)
      : 'transparent',
  }
}
