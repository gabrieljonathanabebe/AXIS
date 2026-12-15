import { takeStyleColors } from '@/legacy/shared/takeStyleColors'
import { chartDefinitionList } from './chartDefinitions'
import { dropChartField, getChartDropSlots } from './chartDropSlots'
import ChartContent from './ChartItem'
import { groupsQuickChartEdits, reduceChart } from './chartReducer'
import { createChartActions } from './createChartActions'
import {
  createChartInstance,
  createDefaultChartSpec,
} from './createChartInstance'
import { renderChartData } from './data/chartData'
import { chartFormatElements } from './format/chartFormatElements'
import { getDefaultChartTitle } from './getChartTitle'

import type { ObjectDefinition } from '@/legacy/objects/object'
import type {
  ChartAction,
  ChartActions,
  ChartFormatElement,
  ChartInstance,
  ChartTemplate,
} from './types'

/** Blueprint of the chart object: sizes, picker options, defaults. */
export const chartObject = {
  defaultSize: { height: 14, width: 12 },
  group: 'charts',
  kind: 'chart',
  label: 'chart',
  minSize: { height: 10, width: 6 },
  options: chartDefinitionList.map(({ icon, label, type }) => ({
    addLabel: `Add ${label} chart`,
    icon,
    label,
    template: { chartType: type, kind: 'chart' },
  })),
  create: (template, place, style) => {
    return createChartInstance({ place, style, type: template.chartType })
  },
  restyle: (chart, style) => {
    const appearance = takeStyleColors(
      chart.spec.appearance,
      createDefaultChartSpec(chart.type, style).appearance,
    )
    return {
      type: 'chart/updateAppearance',
      objectId: chart.id,
      patch: {
        ...appearance,
        tooltip: { ...appearance.tooltip, ...style.tooltip },
      },
    }
  },
  getDefaultTitle: getDefaultChartTitle,
  Content: ChartContent,
  getDropSlots: getChartDropSlots,
  dropField: dropChartField,
  createActions: createChartActions,
  formatElements: chartFormatElements,
  renderData: renderChartData,
  reduce: reduceChart,
  groupsQuickEdits: groupsQuickChartEdits,
} satisfies ObjectDefinition<
  ChartInstance,
  ChartTemplate,
  ChartAction,
  ChartActions,
  ChartFormatElement
>
