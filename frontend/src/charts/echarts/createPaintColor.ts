import { getLinearGradientPoints, hasDataColor } from '@/shared/blocks/paint'
import { createColor } from './createColor'

import type { LinearGradientObject, RadialGradientObject } from 'echarts'
import type { LinearPaint, Paint, RadialPaint } from '@/shared/blocks/paint'

// ===== TYPES =================================================================
/** Color ECharts paints a shape with: one color or a gradient. */
export type PaintColor = string | LinearGradientObject | RadialGradientObject

/** Resolved colors of a gradient with their offsets, for ECharts. */
type ColorStops = LinearGradientObject['colorStops']

// ===== HELPERS ===============================================================
/**
 * Builds a gradient that ECharts draws inside the bounds of each shape,
 * e.g. of every bar. A radial one is a circle around its center, its
 * radius relative to the shorter side, since ECharts knows no ellipses.
 * @param paint Gradient paint with type, angle and shape.
 * @param colorStops Resolved colors with their offsets.
 * @returns Linear or radial gradient for ECharts.
 */
function createGradient(
  paint: LinearPaint | RadialPaint,
  colorStops: ColorStops,
): LinearGradientObject | RadialGradientObject {
  if (paint.kind === 'radial') {
    return {
      colorStops,
      r: paint.radius,
      type: 'radial',
      x: paint.centerX,
      y: paint.centerY,
    }
  }
  return {
    ...getLinearGradientPoints(paint.angle),
    colorStops,
    type: 'linear',
  }
}

// ===== FUNCTIONS =============================================================
/**
 * Resolves a paint into an ECharts color, with the opacity of the paint
 * in every color; the data color takes the color of the series. Without
 * a series color, e.g. under a continuous color scale, a paint in the
 * data color stays empty: the visual map colors the marks, and a fade
 * stays off.
 * @param paint Paint of one chart element, e.g. gridlines or a bar fill.
 * @param seriesColor Resolved color of the series, if it has one.
 * @returns A color, a gradient, or nothing without a series color.
 */
export function createPaintColor(
  paint: Paint,
  seriesColor?: string,
): PaintColor | undefined {
  if (!seriesColor && hasDataColor(paint)) {
    return undefined
  }
  if (paint.kind === 'solid') {
    return createColor(paint, seriesColor)
  }
  return createGradient(
    paint,
    paint.stops.map((stop) => ({
      color:
        createColor(
          { ...stop.color, opacity: stop.color.opacity * paint.opacity },
          seriesColor,
        ) ?? '',
      offset: stop.position,
    })),
  )
}
