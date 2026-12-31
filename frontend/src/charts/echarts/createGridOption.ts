import type { GridComponentOption } from 'echarts'
import type { DataLabels } from '@/charts/appearance/marks/dataLabels'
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
  top: 12,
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
 * Room the plot leaves on each side of the canvas, so HTML parts next to
 * it, e.g. the legend, line up with the plot. Data labels on top get a
 * line more there: a bar can reach the end of its axis.
 * @param coordinates Coordinates of the chart; a radial plot fills its
 *   canvas.
 * @param labels Data labels of the marks, resolved.
 * @returns Insets in pixels per side.
 */
export function getPlotInsets(
  coordinates: ChartCoordinates,
  labels: DataLabels,
): Record<Side, number> {
  if (coordinates === 'radial') {
    return RADIAL_INSETS
  }
  const { placement, textStyle, visible } = labels
  const labelRoom = visible && placement === 'top' ? textStyle.fontSize : 0
  return { ...BASE_GRID, top: BASE_GRID.top + labelRoom }
}

/**
 * Creates the plot grid. Legend and color scale sit next to the canvas as
 * HTML, so the grid only keeps room for the labels.
 * @param labels Data labels of the marks, resolved.
 * @returns Grid margins in pixels.
 */
export function createGridOption(labels: DataLabels): GridComponentOption {
  return { ...getPlotInsets('cartesian', labels), containLabel: false }
}
