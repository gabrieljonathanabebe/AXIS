import { color } from 'echarts'

import type { BrushComponentOption, ECharts } from 'echarts'
import type { ChartTypeDefinition } from '@/charts/chartTypeDefinitions'
import type { ResolvedChartData } from '@/charts/data/resolveChartData'
import type { DataSelection } from '@/queries/selection/dataSelection'
import type { ResolvedStyle } from '@/style/resolveStyle'

// ===== TYPES =================================================================
/**
 * Brush of a chart of points: the area of its own selection, null while
 * it has none. A chart without a brush has none at all.
 */
export type ChartBrush = { coordRange: number[][] | null }

// ===== HELPERS ===============================================================
/**
 * Tells whether a chart selects by drawing an area: only one of points.
 * @param type Type of the chart.
 * @returns True for charts of points, e.g. scatter.
 */
function hasBrush(type: ChartTypeDefinition): boolean {
  return type.dataMode === 'points'
}

/**
 * Finds the numeric range a selection keeps for a field.
 * @param selection Selection of the chart.
 * @param field Name of the field on an axis.
 * @returns Lower and upper bound, or null without a range.
 */
function findRange(
  selection: DataSelection,
  field: string | undefined,
): number[] | null {
  const filter = selection.filters.find((item) => item.field === field)
  return filter?.kind === 'range' ? [filter.min, filter.max] : null
}

// ===== FUNCTIONS =============================================================
/**
 * Creates the brush of a chart: its area when the selection came from
 * this chart and keeps a range on both axes.
 * @param data Resolved data of the chart.
 * @param selection Current data selection.
 * @param visualId Id of the chart.
 * @returns The brush, or null for a chart without one.
 */
export function createChartBrush(
  data: ResolvedChartData,
  selection: DataSelection | null,
  visualId: string,
): ChartBrush | null {
  if (!hasBrush(data.type)) {
    return null
  }
  if (selection?.sourceVisualId !== visualId) {
    return { coordRange: null }
  }
  const xRange = findRange(selection, data.fields.x?.name)
  const yRange = findRange(selection, data.fields.y?.name)
  return { coordRange: xRange && yRange ? [xRange, yRange] : null }
}

/**
 * Creates the brush option of a chart of points, in the accent of the
 * style.
 * @param data Resolved data of the chart.
 * @param style Resolved style of the dashboard.
 * @returns Brush option, or undefined for a chart without a brush.
 */
export function createBrushOption(
  data: ResolvedChartData,
  style: ResolvedStyle,
): BrushComponentOption | undefined {
  if (!hasBrush(data.type)) {
    return undefined
  }
  return {
    brushMode: 'single',
    brushStyle: {
      borderColor: style.colors.accent,
      borderWidth: 1,
      color: color.modifyAlpha(style.colors.accent, 0.12),
    },
    outOfBrush: { colorAlpha: 1 },
    throttleType: 'debounce',
    transformable: false,
    xAxisIndex: 0,
    yAxisIndex: 0,
  }
}

/**
 * Arms the brush of a chart and draws its area. A full `setOption` already
 * clears the brush, so the brush action, which runs over every point,
 * only goes out when there is an area to draw.
 * @param instance ECharts instance of the chart.
 * @param brush Brush of the chart, or null for a chart without one.
 */
export function syncBrush(instance: ECharts, brush: ChartBrush | null): void {
  if (!brush) {
    return
  }
  instance.dispatchAction({
    type: 'takeGlobalCursor',
    key: 'brush',
    brushOption: {
      brushMode: 'single',
      brushType: 'rect',
    },
  })
  if (!brush.coordRange) {
    return
  }
  instance.dispatchAction({
    type: 'brush',
    areas: [
      {
        brushType: 'rect',
        coordRange: brush.coordRange,
        xAxisIndex: 0,
        yAxisIndex: 0,
      },
    ],
  })
}
