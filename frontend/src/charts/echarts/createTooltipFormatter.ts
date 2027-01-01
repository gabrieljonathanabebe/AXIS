import {
  getDefaultColorScaleTitle,
  getValueLabel,
} from '@/charts/data/getChartTitle'
import { formatSelectionLabel } from '@/queries/selection/dataSelection'
import {
  createNumberFormatter,
  formatNumber,
  resolveNumberFormat,
} from '@/shared/format/formatNumber'
import { createAxisLabelFormatter } from './createAxisLabelFormatter'
import { HIGHLIGHT_SERIES_PREFIX } from './plot/selectionStyle'

import type { ChartAppearance } from '@/charts/chartDefinition'
import type { ResolvedChartData } from '@/charts/data/resolveChartData'
import type { DataSelection } from '@/queries/selection/dataSelection'
import type { NumberFormatter } from '@/shared/format/formatNumber'

// ===== TYPES =================================================================
/** Value of a mark as ECharts hands it to the tooltip. */
type TooltipValue = string | number | null | undefined

/** What ECharts hands the tooltip for one mark under the pointer. */
type TooltipParam = {
  axisValue?: TooltipValue
  color?: unknown
  name?: string
  seriesId?: string
  seriesName?: string
  value?: TooltipValue | TooltipValue[]
}

/** Turns a value of the tooltip into its text. */
type ValueFormatter = (value: string | number) => string

/** One line of the tooltip: what it is, its value and its mark color. */
export type TooltipRow = {
  color?: string
  label: string
  value: string
}

/** What the tooltip shows: a heading, e.g. the category, and its lines. */
export type TooltipContent = {
  heading: string | null
  rows: TooltipRow[]
}

/** Turns the marks under the pointer into the content of the tooltip. */
export type TooltipFormatter = (params: unknown) => TooltipContent | null

type CreateTooltipFormatterParams = {
  appearance: ChartAppearance
  data: ResolvedChartData
  selection: DataSelection | null
  visualId: string
}

// ===== CONSTANTS =============================================================
/** Text of a value that is missing. */
const NO_VALUE = 'No value'

// ===== HELPERS ===============================================================
/**
 * Reads the params of ECharts as a list: one entry per mark.
 * @param params What ECharts hands the formatter.
 * @returns The entries; one for a tooltip on a single item.
 */
function asParams(params: unknown): TooltipParam[] {
  return Array.isArray(params)
    ? (params as TooltipParam[])
    : [params as TooltipParam]
}

/**
 * Lets a number formatter take any value; text stays as it is.
 * @param formatNumeric Formatter of numbers.
 * @returns Formatter of numbers and text.
 */
function toValueFormatter(formatNumeric: NumberFormatter): ValueFormatter {
  return (value) =>
    typeof value === 'number' ? formatNumeric(value) : String(value)
}

/**
 * Formats a value of the tooltip.
 * @param value Value of a mark.
 * @param format Formatter of the value.
 * @returns Its text, or "No value" when it is missing.
 */
function formatValue(value: TooltipValue, format: ValueFormatter): string {
  return value === null || value === undefined ? NO_VALUE : format(value)
}

/**
 * Reads the color of a mark; a gradient has none for the line.
 * @param color Color ECharts hands over.
 * @returns The color as CSS, or undefined for anything else.
 */
function getRowColor(color: unknown): string | undefined {
  return typeof color === 'string' ? color : undefined
}

// ===== FUNCTION ==============================================================
/**
 * Creates the content formatter of the tooltip. A point shows one line per
 * encoded field; an aggregated chart shows its category as heading and the
 * value of each series, the color value along a scale, and the selected
 * part as its own line, except in the chart the selection came from.
 * Values follow the number format of the tooltip; what is on Auto there
 * follows the Y axis, e.g. € on both.
 * @param params Resolved appearance and data, selection, id of the chart.
 * @returns Formatter from the params of ECharts to the content.
 */
export function createTooltipFormatter({
  appearance,
  data,
  selection,
  visualId,
}: CreateTooltipFormatterParams): TooltipFormatter {
  // ===== CONSTANTS ===========================================================
  const { fields } = data
  const isSelectionSource = selection?.sourceVisualId === visualId
  const selectionLabel = selection ? formatSelectionLabel(selection) : ''
  const hasSeriesNames =
    data.type.coordinates === 'cartesian' && data.colorMode === 'categorical'
  const valueLabel = getValueLabel(data) ?? 'Value'
  const colorLabel = getDefaultColorScaleTitle(data)
  const formatMeasure = toValueFormatter(
    createNumberFormatter(
      resolveNumberFormat(
        appearance.tooltip.numberFormat,
        appearance.yAxis.labels.numberFormat,
      ),
    ),
  )
  const formatPlain = toValueFormatter(formatNumber)
  const formatX =
    createAxisLabelFormatter('x', appearance.xAxis.labels, data) ?? String

  /**
   * Lines of a point: one per encoded field, in the order X, Y, size,
   * color, as the point holds its values.
   * @param values Values of the point.
   * @returns The lines, named by their fields.
   */
  function createPointRows(values: TooltipValue[]): TooltipRow[] {
    const dimensions = [
      [fields.x, formatX],
      [fields.y, formatMeasure],
      [fields.size, formatPlain],
      [fields.color, formatPlain],
    ] as const
    return dimensions.flatMap(([field, format], index) => {
      if (!field) {
        return []
      }
      return [{ label: field.name, value: formatValue(values[index], format) }]
    })
  }

  /**
   * Lines of one aggregated mark: its value and, along a scale, its color
   * value. A highlight series is named after the selection.
   * @param entry Mark under the pointer.
   * @returns The lines; none for a highlight in the chart that selected.
   */
  function createValueRows(entry: TooltipParam): TooltipRow[] {
    const isHighlight = Boolean(
      selection && entry.seriesId?.startsWith(HIGHLIGHT_SERIES_PREFIX),
    )
    if (isHighlight && isSelectionSource) {
      return []
    }
    const values = Array.isArray(entry.value) ? entry.value : null
    const baseLabel = hasSeriesNames
      ? entry.seriesName || valueLabel
      : valueLabel
    const highlightLabel = hasSeriesNames
      ? `${selectionLabel} · ${baseLabel}`
      : selectionLabel
    const valueRow: TooltipRow = {
      color: getRowColor(entry.color),
      label: isHighlight ? highlightLabel : baseLabel,
      value: formatValue(
        values ? values[1] : (entry.value as TooltipValue),
        formatMeasure,
      ),
    }
    if (data.colorMode !== 'continuous' || !values) {
      return [valueRow]
    }
    return [
      valueRow,
      { label: colorLabel, value: formatValue(values[2], formatPlain) },
    ]
  }

  // ===== RETURN ==============================================================
  return (params) => {
    const entries = asParams(params)
    const [first] = entries
    if (!first) {
      return null
    }
    if (data.type.dataMode === 'points') {
      const values = Array.isArray(first.value) ? first.value : []
      return { heading: null, rows: createPointRows(values) }
    }
    const category = first.axisValue ?? first.name
    return {
      heading:
        category === null || category === undefined || category === ''
          ? null
          : formatX(category),
      rows: entries.flatMap(createValueRows),
    }
  }
}
