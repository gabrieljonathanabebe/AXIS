import { createDefaultChartSpec } from './createChartInstance'

import type { ResolvedStyle } from '@/dashboardStyle/types'
import type { ObjectDispatch } from '@/objects/object'
import type { ChartAction, ChartActions } from './types'

// ===== FUNCTION ==============================================================
/**
 * Turns format and Build panel edits into actions on one chart.
 * @param chartId Id of the chart the actions change.
 * @param dispatch Sends the actions to the workspace.
 * @param style Current style, for the defaults of a new chart type.
 * @returns Actions of the chart.
 */
export function createChartActions(
  chartId: string,
  dispatch: ObjectDispatch<ChartAction>,
  style: ResolvedStyle,
): ChartActions {
  return {
    setAppearance: (key, value) => {
      dispatch({
        type: 'chart/updateAppearance',
        objectId: chartId,
        patch: { [key]: value },
      })
    },
    setChartType: (type) => {
      dispatch({
        type: 'chart/setType',
        objectId: chartId,
        chartType: type,
        defaultSpec: createDefaultChartSpec(type, style),
      })
    },
    setContainer: (container) => {
      dispatch({
        type: 'object/updateContainer',
        objectId: chartId,
        patch: container,
      })
    },
    setData: (patch) => {
      dispatch({ type: 'chart/updateData', objectId: chartId, patch })
    },
    setEncodingField: (encodingKey, fieldName) => {
      dispatch({
        type: 'chart/updateEncoding',
        objectId: chartId,
        patch: { [encodingKey]: fieldName || undefined },
      })
    },
    setInteraction: (key, value) => {
      dispatch({
        type: 'chart/updateInteraction',
        objectId: chartId,
        patch: { [key]: value },
      })
    },
  }
}
