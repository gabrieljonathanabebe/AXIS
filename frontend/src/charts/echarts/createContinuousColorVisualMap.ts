import { color } from 'echarts'

import { getSortedStops } from '@/shared/paint'
import { resolveColor } from './resolveColor'

import type { ContinuousVisualMapComponentOption } from 'echarts'
import type { NumericDomain } from '@/charts/getNumericDomain'
import type { DataColorScale } from '@/charts/types'
import type { GradientStop } from '@/shared/paint'

// ===== TYPES =================================================================
type CreateContinuousColorVisualMapParams = {
  dimension: number
  range: NumericDomain
  scale: DataColorScale
}

// ===== CONSTANTS =============================================================
/**
 * Colors the visual map samples an unevenly spaced gradient in, one per
 * percent from the minimum to the maximum.
 */
const SAMPLE_COUNT = 101

// ===== HELPERS ===============================================================
/**
 * Color of a gradient at one place, between the two stops around it.
 * @param stops Stops sorted by position, with resolved colors.
 * @param position Place from 0 at the minimum to 1 at the maximum.
 * @returns The mixed color at that place.
 */
function getColorAt(
  stops: { color: string; position: number }[],
  position: number,
): string {
  const nextIndex = stops.findIndex((stop) => stop.position >= position)
  if (nextIndex <= 0) {
    return stops[nextIndex === 0 ? 0 : stops.length - 1].color
  }
  const previous = stops[nextIndex - 1]
  const next = stops[nextIndex]
  const share =
    (position - previous.position) / (next.position - previous.position)
  return color.lerp(share, [previous.color, next.color])
}

// ===== FUNCTIONS =============================================================
/**
 * Colors of a gradient as the visual map takes them: ECharts spaces its
 * colors evenly from minimum to maximum, so evenly spaced stops pass as
 * they are and others are sampled once per percent.
 * @param stops Stops of the data color scale.
 * @returns Resolved colors from the minimum to the maximum.
 */
export function getVisualMapColors(stops: GradientStop[]): string[] {
  const sortedStops = getSortedStops(stops).map((stop) => ({
    color: color.modifyAlpha(resolveColor(stop.color), stop.opacity),
    position: stop.position,
  }))
  const lastIndex = sortedStops.length - 1
  const isEven = sortedStops.every((stop, index) => {
    return stop.position === index / lastIndex
  })
  if (isEven) {
    return sortedStops.map((stop) => stop.color)
  }
  return Array.from({ length: SAMPLE_COUNT }, (_, index) => {
    return getColorAt(sortedStops, index / (SAMPLE_COUNT - 1))
  })
}

/**
 * Creates the visual map that colors the marks of a continuous color
 * field. It stays hidden: the chart shows the color scale itself, as
 * HTML next to the canvas.
 * @param params Data dimension that holds the color value, the range
 *   from `getColorScaleRange` and the scale of the data color.
 * @returns Hidden visual map of the scale.
 */
export function createContinuousColorVisualMap({
  dimension,
  range,
  scale,
}: CreateContinuousColorVisualMapParams): ContinuousVisualMapComponentOption {
  return {
    dimension,
    inRange: { color: getVisualMapColors(scale.stops) },
    max: range.max,
    min: range.min,
    show: false,
    type: 'continuous',
  }
}
