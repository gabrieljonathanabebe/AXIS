import type { GridComponentOption } from 'echarts'
import type { ChartCoordinates } from '@/charts/chartTypeDefinitions'
import type { Side } from '@/shared/blocks/anchor'

// ===== CONSTANTS =============================================================
/**
 * Room for the axis labels on each side of the plot; the axis titles have
 * areas of their own next to the canvas.
 */
const BASE_GRID = {
  bottom: 24,
  left: 44,
  right: 32,
  top: 28,
} satisfies Record<Side, number>

/** A radial plot leaves no room: it centers in its canvas. */
const RADIAL_INSETS = {
  bottom: 0,
  left: 0,
  right: 0,
  top: 0,
} satisfies Record<Side, number>

// ===== FUNCTIONS =============================================================
/**
 * Creates the plot grid. Legend and color scale sit next to the canvas as
 * HTML, so the grid only keeps room for the axes.
 * @returns Grid margins in pixels.
 */
export function createGridOption(): GridComponentOption {
  return { ...BASE_GRID, containLabel: false }
}

/**
 * Room the plot leaves on each side of the canvas, so HTML parts next to
 * it, e.g. the legend, line up with the plot.
 * @param coordinates Coordinates of the chart; a radial plot fills its
 *   canvas.
 * @returns Insets in pixels per side.
 */
export function getPlotInsets(
  coordinates: ChartCoordinates,
): Record<Side, number> {
  return coordinates === 'radial' ? RADIAL_INSETS : BASE_GRID
}
