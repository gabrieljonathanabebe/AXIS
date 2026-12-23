import { getAggregatedLabel } from '@/queries/aggregations'

import type { ResolvedChartData } from './resolveChartData'

// ===== FUNCTIONS =============================================================
/**
 * Names the drawn value after its field and aggregation.
 * @param data Resolved data of the chart.
 * @returns E.g. "Count of country", the field alone for points, or
 *   undefined without a value field.
 */
export function getValueLabel(data: ResolvedChartData): string | undefined {
  if (!data.valueField) {
    return undefined
  }
  return data.aggregation
    ? getAggregatedLabel(data.valueField.name, data.aggregation)
    : data.valueField.name
}

/**
 * Default title of a chart: the value by X, or the value vs. X for points.
 * @param data Resolved data of the chart.
 * @returns E.g. "Sum of revenue by month", or "Untitled Chart" without
 *   any field.
 */
export function getDefaultChartTitle(data: ResolvedChartData): string {
  const { x, y } = data.fields
  if (!x && !y) {
    return 'Untitled Chart'
  }
  const xLabel = data.timeGrain ?? x?.name ?? 'Category'
  const yLabel = getValueLabel(data) ?? 'Value'
  return data.type.dataMode === 'points'
    ? `${yLabel} vs. ${xLabel}`
    : `${yLabel} by ${xLabel}`
}

/**
 * Default title of an axis: X shows its field, Y the drawn value.
 * @param data Resolved data of the chart.
 * @param axis The axis to name.
 * @returns E.g. "country" or "Count of country"; empty without a field.
 */
export function getDefaultAxisTitle(
  data: ResolvedChartData,
  axis: 'x' | 'y',
): string {
  return (axis === 'x' ? data.fields.x?.name : getValueLabel(data)) ?? ''
}

/**
 * Default title of the color scale: the field that colors the marks, with
 * its aggregation when the chart aggregates it.
 * @param data Resolved data of the chart.
 * @returns E.g. "Mean of profit" on bars or "profit" on a scatter; empty
 *   without a color field.
 */
export function getDefaultColorScaleTitle(data: ResolvedChartData): string {
  const { color } = data.fields
  if (!color) {
    return ''
  }
  return data.colorAggregation
    ? getAggregatedLabel(color.name, data.colorAggregation)
    : color.name
}
