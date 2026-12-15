import { updateSpecPart } from '@/legacy/objects/object'
import { getChartDefinition } from './chartDefinitions'

import type {
  ChartAction,
  ChartAggregationKey,
  ChartDataPatch,
  ChartEncoding,
  ChartInstance,
  ChartSpec,
  ChartType,
} from './types'

// ===== CONSTANTS =============================================================
const AGGREGATION_KEYS: ReadonlySet<string> = new Set([
  'aggregation',
  'colorAggregation',
] satisfies ChartAggregationKey[])

// ===== HELPERS ===============================================================
/**
 * Keeps the fields the new type can encode; points and aggregated charts
 * read data differently, so switching between them starts empty.
 * @param encoding Encoding of the chart before the switch.
 * @param fromType Type before the switch.
 * @param toType Type after the switch.
 * @returns The encodings the new type has a slot for.
 */
function carryOverEncoding(
  encoding: ChartEncoding,
  fromType: ChartType,
  toType: ChartType,
): ChartEncoding {
  const target = getChartDefinition(toType)
  if (getChartDefinition(fromType).dataMode !== target.dataMode) {
    return {}
  }
  return Object.fromEntries(
    Object.entries(encoding).filter(([key]) => {
      return target.encodings.some((definition) => definition.key === key)
    }),
  )
}

/**
 * Switches the type of a chart. Its data spec stays, so time grain, sort
 * and show come back after a detour; whether they apply to the new type,
 * the effective helpers decide. Only what the new type reads differently
 * starts from its defaults: legend and data labels sit differently in
 * cartesian and radial charts.
 * @param chart Chart to switch.
 * @param chartType New type.
 * @param defaultSpec Spec of a new chart of that type.
 * @returns The chart of the new type.
 */
function setChartType(
  chart: ChartInstance,
  chartType: ChartType,
  defaultSpec: ChartSpec,
): ChartInstance {
  const from = getChartDefinition(chart.type)
  const to = getChartDefinition(chartType)
  const isCoordinatesChange = from.coordinates !== to.coordinates
  const isDataModeChange = from.dataMode !== to.dataMode
  const { appearance } = isCoordinatesChange ? defaultSpec : chart.spec
  return {
    ...chart,
    type: chartType,
    spec: {
      ...chart.spec,
      appearance: {
        ...chart.spec.appearance,
        dataLabels: {
          ...chart.spec.appearance.dataLabels,
          visible: appearance.dataLabels.visible,
          position: defaultSpec.appearance.dataLabels.position,
        },
        legend: {
          ...chart.spec.appearance.legend,
          position: {
            ...chart.spec.appearance.legend.position,
            side: appearance.legend.position.side,
          },
        },
      },
      data: {
        ...chart.spec.data,
        aggregation: isDataModeChange
          ? defaultSpec.data.aggregation
          : chart.spec.data.aggregation,
        encoding: carryOverEncoding(
          chart.spec.data.encoding,
          chart.type,
          chartType,
        ),
      },
    },
  }
}

/**
 * Tells whether a data patch only changes aggregations.
 * @param patch Change of the chart data.
 * @returns True if every key is an aggregation.
 */
function isAggregationPatch(patch: ChartDataPatch): boolean {
  return Object.keys(patch).every((key) => AGGREGATION_KEYS.has(key))
}

// ===== FUNCTIONS =============================================================
/**
 * Applies a change to the content of a chart.
 * @param chart Chart to change.
 * @param action Change of its type, data, encoding or formatting.
 * @returns The changed chart.
 */
export function reduceChart(
  chart: ChartInstance,
  action: ChartAction,
): ChartInstance {
  switch (action.type) {
    case 'chart/setType':
      return setChartType(chart, action.chartType, action.defaultSpec)
    case 'chart/updateAppearance':
      return updateSpecPart(chart, 'appearance', action.patch)
    case 'chart/updateData':
      return updateSpecPart(chart, 'data', action.patch)
    case 'chart/updateEncoding':
      return updateSpecPart(chart, 'data', {
        encoding: { ...chart.spec.data.encoding, ...action.patch },
      })
    case 'chart/updateInteraction':
      return updateSpecPart(chart, 'interaction', action.patch)
  }
}

/**
 * Whether quick repeats of a chart action count as one undo step: only
 * aggregation changes do among the data; sort, limit and time grain keep
 * a step per change.
 * @param action Chart action that was just applied.
 * @returns False for data changes other than aggregations.
 */
export function groupsQuickChartEdits(action: ChartAction): boolean {
  return action.type !== 'chart/updateData' || isAggregationPatch(action.patch)
}
