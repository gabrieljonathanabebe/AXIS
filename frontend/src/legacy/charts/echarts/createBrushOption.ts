import { color } from 'echarts'

import { isPointsChartType } from '@/legacy/charts/chartDefinitions'

import type { BrushComponentOption, ECharts } from 'echarts'
import type { ChartInstance, ChartType } from '@/legacy/charts/types'
import type { DataSelection } from '@/legacy/queries/selection/types'
import type { ChartTheme } from './chartTheme'

// ===== HELPERS ===============================================================
function findRange(
  selection: DataSelection,
  field: string | undefined,
): number[] | null {
  const filter = selection.filters.find((item) => item.field === field)
  return filter?.kind === 'range' ? [filter.min, filter.max] : null
}

function getBrushCoordRange(
  chart: ChartInstance,
  selection: DataSelection | null,
): number[][] | null {
  if (selection?.sourceChartId !== chart.id) {
    return null
  }
  const { x, y } = chart.spec.data.encoding
  const xRange = findRange(selection, x)
  const yRange = findRange(selection, y)
  return xRange && yRange ? [xRange, yRange] : null
}

// ===== FUNCTIONS =============================================================
function isBrushableChart(chartType: ChartType): boolean {
  return isPointsChartType(chartType)
}

export function createBrushOption(
  chartType: ChartType,
  theme: ChartTheme,
): BrushComponentOption | undefined {
  if (!isBrushableChart(chartType)) {
    return undefined
  }
  return {
    brushMode: 'single',
    brushStyle: {
      borderColor: theme.style.colors.accent,
      borderWidth: 1,
      color: color.modifyAlpha(theme.style.colors.accent, 0.12),
    },
    outOfBrush: { colorAlpha: 1 },
    throttleType: 'debounce',
    transformable: false,
    xAxisIndex: 0,
    yAxisIndex: 0,
  }
}

/**
 * Arms the brush of a points chart and draws the selection made with it.
 * A full `setOption` already clears the brush, so the brush action, which
 * runs over every point, only goes out when this chart has an area to draw.
 * @param instance ECharts instance of the chart.
 * @param chart Chart whose brush is synced.
 * @param selection Current data selection, drawn when it came from this chart.
 */
export function syncBrush(
  instance: ECharts,
  chart: ChartInstance,
  selection: DataSelection | null,
): void {
  if (!isBrushableChart(chart.type)) {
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
  const coordRange = getBrushCoordRange(chart, selection)
  if (!coordRange) {
    return
  }
  instance.dispatchAction({
    type: 'brush',
    areas: [{ brushType: 'rect', coordRange, xAxisIndex: 0, yAxisIndex: 0 }],
  })
}
