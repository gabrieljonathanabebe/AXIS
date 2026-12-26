import { getPeriodEnd } from '@/shared/blocks/timeGrain'

import type { ECElementEvent } from 'echarts'
import type { ResolvedChartData } from '@/charts/data/resolveChartData'
import type {
  DataSelection,
  SelectionFilter,
} from '@/queries/selection/dataSelection'

// ===== TYPES =================================================================
/** What ECharts reports when an area has been drawn with the brush. */
type BrushEndEvent = {
  areas?: Array<{ coordRange?: number[][] }>
}

// ===== HELPERS ===============================================================
/**
 * Creates the filter of a numeric range, whichever way it was drawn.
 * @param field Name of the field.
 * @param range Both ends of the range.
 * @returns Range filter from the lower to the upper end.
 */
function createRangeFilter(field: string, range: number[]): SelectionFilter {
  return {
    kind: 'range',
    field,
    min: Math.min(...range),
    max: Math.max(...range),
  }
}

/**
 * Creates the selection of one value of a field.
 * @param sourceVisualId Id of the chart that selects.
 * @param field Name of the field.
 * @param value Selected value, e.g. a category.
 * @returns Selection with one value filter.
 */
function createValueSelection(
  sourceVisualId: string,
  field: string,
  value: string,
): DataSelection {
  return {
    sourceVisualId,
    filters: [{ kind: 'values', field, values: [value] }],
  }
}

// ===== FUNCTIONS =============================================================
/**
 * Turns a click on a mark into a selection: the category of a bar, line
 * point or pie slice (a date selects its whole period), the color category
 * of a point.
 * @param event Click event of ECharts.
 * @param data Resolved data of the chart.
 * @param visualId Id of the chart, the source of the selection.
 * @returns The selection, or null for clicks without a data point, e.g. on
 *   the line itself, and for points without color categories.
 */
export function createSelectionFromEvent(
  event: ECElementEvent,
  data: ResolvedChartData,
  visualId: string,
): DataSelection | null {
  if (event.componentType !== 'series' || event.dataIndex === undefined) {
    return null
  }
  if (data.type.dataMode === 'points') {
    const { color } = data.fields
    if (data.colorMode !== 'categorical' || !color || !event.seriesName) {
      return null
    }
    return createValueSelection(visualId, color.name, event.seriesName)
  }
  const { x } = data.fields
  if (!x) {
    return null
  }
  const grain = data.timeGrain
  const end = grain ? getPeriodEnd(event.name, grain) : null
  if (grain && end) {
    return {
      sourceVisualId: visualId,
      filters: [
        { kind: 'date_range', field: x.name, start: event.name, end, grain },
      ],
    }
  }
  return createValueSelection(visualId, x.name, event.name)
}

/**
 * Turns a drawn area into a selection of both ranges, X and Y.
 * @param event Brush end event of ECharts.
 * @param data Resolved data of the chart.
 * @param visualId Id of the chart, the source of the selection.
 * @returns The selection, or null without an area or without both axes.
 */
export function createSelectionFromBrush(
  event: unknown,
  data: ResolvedChartData,
  visualId: string,
): DataSelection | null {
  const { areas } = event as BrushEndEvent
  const [xRange, yRange] = areas?.[0]?.coordRange ?? []
  const { x, y } = data.fields
  if (!xRange || !yRange || !x || !y) {
    return null
  }
  return {
    sourceVisualId: visualId,
    filters: [
      createRangeFilter(x.name, xRange),
      createRangeFilter(y.name, yRange),
    ],
  }
}
