import { createAggregatedCartesianPlot } from './createAggregatedCartesianPlot'
import { createAggregatedRadialPlot } from './createAggregatedRadialPlot'
import { createPointsCartesianPlot } from './createPointsCartesianPlot'

import type { PlotInput, PlotOption } from './plotTypes'

// ===== FUNCTION ==============================================================
/**
 * Builds the data part of the option, chosen by the properties of the
 * type: a chart of points, or an aggregated one with axes or round.
 * @param input Resolved data and appearance, results, selection, style.
 * @returns Series, axes, color scale and legend entries.
 */
export function createPlot(input: PlotInput): PlotOption {
  const { coordinates, dataMode } = input.data.type
  if (dataMode === 'points') {
    return createPointsCartesianPlot(input)
  }
  return coordinates === 'radial'
    ? createAggregatedRadialPlot(input)
    : createAggregatedCartesianPlot(input)
}
