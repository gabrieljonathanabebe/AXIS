import {
  createNumberFormatter,
  resolveNumberFormat,
} from '@/shared/format/formatNumber'
import { createTextStyleOption } from './createTextStyleOption'

import type { LineSeriesOption } from 'echarts'
import type { DataLabels } from '@/charts/appearance/marks/dataLabels'
import type { ChartAppearance } from '@/charts/chartDefinition'
import type { NumberFormatter } from '@/shared/format/formatNumber'

// ===== TYPES =================================================================
type SeriesLabelOption = NonNullable<LineSeriesOption['label']>

type LabelParams = {
  value?: unknown
}

// ===== HELPERS ===============================================================
/**
 * Reads the number of a label: the value itself, or the second entry of
 * a row like [category, value, color].
 * @param value Data of one mark.
 * @returns The number, or null without one.
 */
function getLabelValue(value: unknown): number | null {
  const labelValue = Array.isArray(value) ? value[1] : value
  return typeof labelValue === 'number' ? labelValue : null
}

// ===== FUNCTION ==============================================================
/**
 * Creates the data labels of a series, in their placement.
 * @param labels Data labels of the marks, resolved.
 * @param formatValue Formatter for the label values; without it ECharts
 * shows its default label.
 * @returns Label option of the series.
 */
export function createSeriesLabelOption(
  labels: DataLabels,
  formatValue?: NumberFormatter,
): SeriesLabelOption {
  return {
    ...createTextStyleOption(labels.textStyle),
    formatter: formatValue
      ? ({ value }: LabelParams) => {
          const labelValue = getLabelValue(value)
          return labelValue === null ? '' : formatValue(labelValue)
        }
      : undefined,
    position: labels.placement ?? undefined,
    show: labels.visible,
  }
}

/**
 * Number formatter of the data labels; what is on Auto follows the Y axis.
 * @param appearance Appearance of the chart.
 * @returns Formatter for the label values.
 */
export function createLabelNumberFormatter(
  appearance: ChartAppearance,
): NumberFormatter {
  return createNumberFormatter(
    resolveNumberFormat(
      appearance.marks.labels.numberFormat,
      appearance.yAxis.labels.numberFormat,
    ),
  )
}
