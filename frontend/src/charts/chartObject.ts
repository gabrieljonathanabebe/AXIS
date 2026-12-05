import { chartDefinitionList } from './chartDefinitions'
import { groupsQuickChartEdits, reduceChart } from './chartReducer'
import { createChartInstance } from './createChartInstance'
import { getDefaultChartTitle } from './getChartTitle'

import type { ObjectDefinition } from '@/objects/object'
import type { ChartAction, ChartInstance, ChartTemplate } from './types'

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
  getDefaultTitle: getDefaultChartTitle,
  reduce: reduceChart,
  groupsQuickEdits: groupsQuickChartEdits,
} satisfies ObjectDefinition<ChartInstance, ChartTemplate, ChartAction>
