import { createDefaultChartSpec } from './createChartInstance'

import type { ResolvedStyle } from '@/dashboardStyle/types'
import type { WorkspaceAction } from '@/workspace/types'
import type { ChartActions } from './types'

// ===== TYPES =================================================================
type ChartActionsParams = {
  dispatch: (action: WorkspaceAction) => void
  selectedChartId: string | null
  style: ResolvedStyle
}

// ===== FUNCTION ==============================================================
/**
 * Turns format and Build panel edits into actions on the selected chart.
 * @param params Dispatch, selected chart and the current style.
 * @returns Actions of the selected chart.
 */
export function createChartActions({
  dispatch,
  selectedChartId,
  style,
}: ChartActionsParams): ChartActions {
  function dispatchForChart(
    createAction: (chartId: string) => WorkspaceAction,
  ) {
    if (selectedChartId) {
      dispatch(createAction(selectedChartId))
    }
  }

  return {
    setAppearance: (key, value) => {
      dispatchForChart((chartId) => ({
        type: 'chart/updateAppearance',
        objectId: chartId,
        patch: { [key]: value },
      }))
    },
    setChartType: (type) => {
      dispatchForChart((chartId) => ({
        type: 'chart/setType',
        objectId: chartId,
        chartType: type,
        defaultSpec: createDefaultChartSpec(type, style),
      }))
    },
    setContainer: (container) => {
      dispatchForChart((chartId) => ({
        type: 'object/updateContainer',
        objectId: chartId,
        patch: container,
      }))
    },
    setData: (patch) => {
      dispatchForChart((chartId) => ({
        type: 'chart/updateData',
        objectId: chartId,
        patch,
      }))
    },
    setEncodingField: (encodingKey, fieldName) => {
      dispatchForChart((chartId) => ({
        type: 'chart/updateEncoding',
        objectId: chartId,
        patch: { [encodingKey]: fieldName || undefined },
      }))
    },
    setInteraction: (key, value) => {
      dispatchForChart((chartId) => ({
        type: 'chart/updateInteraction',
        objectId: chartId,
        patch: { [key]: value },
      }))
    },
    setTitle: (title) => {
      dispatchForChart((chartId) => ({
        type: 'object/updateTitle',
        objectId: chartId,
        patch: title,
      }))
    },
  }
}
