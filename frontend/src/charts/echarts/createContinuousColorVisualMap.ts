import { getGradientStopAt, getSortedStops } from '@/shared/blocks/paint'
import { createColor } from './createColor'

import type { ContinuousVisualMapComponentOption } from 'echarts'
import type { DataColor } from '@/charts/appearance/marks/dataColor'
import type { NumericDomain } from '@/charts/getNumericDomain'
import type { GradientStop } from '@/shared/blocks/paint'

// ===== TYPES =================================================================
type CreateContinuousColorVisualMapParams = {
  dimension: number
  range: NumericDomain
  scale: DataColor['scale']
}

// ===== CONSTANTS =============================================================
/**
 * Colors the visual map samples an unevenly spaced gradient in, one per
 * percent from the minimum to the maximum.
 */
const SAMPLE_COUNT = 101

// ===== FUNCTIONS =============================================================
/**
 * Colors of a gradient as the visual map takes them: ECharts spaces its
 * colors evenly from minimum to maximum, so evenly spaced stops pass as
 * they are and others are sampled once per percent.
 * @param stops Stops of the data color scale.
 * @returns Resolved colors from the minimum to the maximum.
 */
export function getVisualMapColors(stops: GradientStop[]): string[] {
  const sortedStops = getSortedStops(stops)
  const lastIndex = sortedStops.length - 1
  const isEven = sortedStops.every((stop, index) => {
    return stop.position === index / lastIndex
  })
  const shownStops = isEven
    ? sortedStops
    : Array.from({ length: SAMPLE_COUNT }, (_, index) => {
        return getGradientStopAt(sortedStops, index / (SAMPLE_COUNT - 1))
      })
  return shownStops.map((stop) => createColor(stop.color) ?? '')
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
