import { getLabelValues } from '@/charts/appearance/axes/axisLabels'
import { createDateFormatter } from '@/shared/format/formatDate'
import { createNumberFormatter } from '@/shared/format/formatNumber'

import type {
  AxisLabels,
  LabelPlace,
} from '@/charts/appearance/axes/axisLabels'
import type { ResolvedChartData } from '@/charts/data/resolveChartData'
import type { DateFormatter } from '@/shared/format/formatDate'
import type { NumberFormatter } from '@/shared/format/formatNumber'

// ===== TYPES =================================================================
/** Value of an axis tick: a number, a date or a category. */
type AxisLabelValue = string | number

/** Turns the value of a tick into its label. */
export type AxisLabelFormatter = (value: AxisLabelValue) => string

// ===== HELPERS ===============================================================
/**
 * Reads an axis value as number.
 * @param value Value of an axis tick.
 * @returns The finite number, or null for empty and non-numeric values.
 */
function toFiniteNumber(value: AxisLabelValue): number | null {
  if (value === '') {
    return null
  }
  const numericValue = Number(value)
  return Number.isFinite(numericValue) ? numericValue : null
}

// ===== FUNCTIONS =============================================================
/**
 * Number formatter of labels, e.g. for the Y values in the tooltip.
 * @param labels Labels of an axis or of the color scale.
 * @returns Formatter in their number format.
 */
export function createAxisNumberFormatter(labels: AxisLabels): NumberFormatter {
  return createNumberFormatter(labels.numberFormat)
}

/**
 * Creates the date formatter of a place if its labels show dates; the
 * dates on X follow the time grain of the chart, e.g. "Mar 2025" by
 * month.
 * @param place Axis or color scale.
 * @param labels Labels of that place.
 * @param data Resolved data of the chart.
 * @returns Formatter for the dates, or null for a place without dates.
 */
export function createAxisDateFormatter(
  place: LabelPlace,
  labels: AxisLabels,
  data: ResolvedChartData,
): DateFormatter | null {
  if (getLabelValues(place, data) !== 'date') {
    return null
  }
  const grain = place === 'x' ? data.timeGrain : null
  return createDateFormatter(labels.dateFormat, grain)
}

/**
 * Creates the label formatter of a place: dates in their format, numbers
 * in their number format; categories keep their names.
 * @param place Axis or color scale.
 * @param labels Labels of that place.
 * @param data Resolved data of the chart.
 * @returns Formatter for ECharts, or undefined for categories.
 */
export function createAxisLabelFormatter(
  place: LabelPlace,
  labels: AxisLabels,
  data: ResolvedChartData,
): AxisLabelFormatter | undefined {
  const formatDateValue = createAxisDateFormatter(place, labels, data)
  if (formatDateValue) {
    return formatDateValue
  }
  if (getLabelValues(place, data) === 'category') {
    return undefined
  }
  const formatNumericValue = createAxisNumberFormatter(labels)
  return (value) => {
    const numericValue = toFiniteNumber(value)
    return numericValue === null
      ? String(value)
      : formatNumericValue(numericValue)
  }
}
