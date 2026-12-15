import { color } from 'echarts'

import { getLinearGradientPoints, hasSeriesColor } from '@/legacy/shared/paint'
import { resolveColor } from './resolveColor'

import type { LinearGradientObject, RadialGradientObject } from 'echarts'
import type { Paint } from '@/legacy/shared/paint'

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
  paint: Extract<Paint, { kind: 'gradient' }>,
  colorStops: ColorStops,
): LinearGradientObject | RadialGradientObject {
  if (paint.type === 'radial') {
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
 * Resolves a paint into an ECharts color; the data color takes the color
 * of the series. Without a series color, e.g. under a continuous color
 * scale, a paint in the data color stays empty: the visual map colors the
 * marks, and a fade stays off. Item styles have no border opacity, so a
 * border passes its opacity into the colors.
 * @param paint Paint of one chart element, e.g. gridlines or a bar fill.
 * @param opacity Opacity folded into every color, 1 for none.
 * @param seriesColor Resolved color of the series, if it has one.
 * @returns A color, a gradient, or nothing without a series color.
 */
export function createPaintColor(
  paint: Paint,
  opacity = 1,
  seriesColor?: string,
): PaintColor | undefined {
  if (!seriesColor && hasSeriesColor(paint)) {
    return undefined
  }
  if (paint.kind === 'solid') {
    return color.modifyAlpha(resolveColor(paint.color, seriesColor), opacity)
  }
  return createGradient(
    paint,
    paint.stops.map((stop) => ({
      color: color.modifyAlpha(
        resolveColor(stop.color, seriesColor),
        stop.opacity * opacity,
      ),
      offset: stop.position,
    })),
  )
}
