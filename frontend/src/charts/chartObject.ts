import { takeStyleColors } from '@/shared/takeStyleColors'
import { chartDefinitionList } from './chartDefinitions'
import { groupsQuickChartEdits, reduceChart } from './chartReducer'
import {
  createChartInstance,
  createDefaultChartSpec,
} from './createChartInstance'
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
  reduce: reduceChart,
  groupsQuickEdits: groupsQuickChartEdits,
} satisfies ObjectDefinition<ChartInstance, ChartTemplate, ChartAction>
