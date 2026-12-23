import { getChartTypeDefinition } from '@/charts/chartTypeDefinitions'
import { isCategoryField, isDateField } from '@/datasets/semanticRoles'
import { getAggregatedLabel, getAggregations } from '@/queries/aggregations'

import type { ChartData } from '@/charts/chartDefinition'
import type {
  ChartEncoding,
  ChartType,
  ChartTypeDefinition,
  EncodingDefinition,
} from '@/charts/chartTypeDefinitions'
import type { DataField } from '@/datasets/types'
import type { Aggregation } from '@/queries/aggregations'
import type { TimeGrain } from '@/shared/api/schema'
import type { ChartLimit, ChartSort } from './order'

// ===== TYPES =================================================================
/** How a chart colors its marks: one color, categories or a scale. */
export type ColorMode = 'constant' | 'categorical' | 'continuous'

/** The fields of a chart, by encoding; only those its type shows. */
type ChartFields = {
  x?: DataField
  y?: DataField
  color?: DataField
  size?: DataField
}

/**
 * What applies to a chart now, derived from its data and fields; query,
 * ECharts, default titles and panel hints read only this (8.3).
 */
export type ResolvedChartData = {
  type: ChartTypeDefinition
  fields: ChartFields
  valueField: DataField | undefined
  aggregation: Aggregation | null
  aggregations: Aggregation[]
  colorMode: ColorMode
  colorAggregation: Aggregation | null
  timeGrain: TimeGrain | null
  order: { sort: ChartSort; limit: ChartLimit | null } | null
  missing: EncodingDefinition[]
}

// ===== HELPERS ===============================================================
/**
 * Looks up the fields of the encodings the type has; a field kept from
 * another type, e.g. Color on a pie, is left out.
 * @param type Definition of the chart type.
 * @param encoding Field names the chart holds.
 * @param fields Fields of the chart's dataset.
 * @returns The fields by encoding.
 */
function getChartFields(
  type: ChartTypeDefinition,
  encoding: ChartEncoding,
  fields: DataField[],
): ChartFields {
  const chartFields: ChartFields = {}
  for (const { key } of type.encodings) {
    chartFields[key] = fields.find((field) => field.name === encoding[key])
  }
  return chartFields
}

/**
 * Tells how the color field colors the marks.
 * @param type Definition of the chart type.
 * @param color Field on Color, if any.
 * @returns A scale for measures and, with points, for dates; categories
 *   for anything else and always on a circle; one color without a field.
 */
function getColorMode(
  type: ChartTypeDefinition,
  color: DataField | undefined,
): ColorMode {
  if (type.coordinates === 'radial') {
    return 'categorical'
  }
  if (!color) {
    return 'constant'
  }
  const isScale =
    color.semantic_role === 'measure' ||
    (type.dataMode === 'points' && isDateField(color))
  return isScale ? 'continuous' : 'categorical'
}

/**
 * Tells the time grain of a date on X: the chosen one, else the grain the
 * field was stored in, else days.
 * @param type Definition of the chart type.
 * @param data Data of the chart.
 * @param x Field on X, if any.
 * @returns The grain, or null for points and for X without dates.
 */
function getTimeGrain(
  type: ChartTypeDefinition,
  data: ChartData,
  x: DataField | undefined,
): TimeGrain | null {
  if (type.dataMode === 'points' || !x || !isDateField(x)) {
    return null
  }
  return data.timeGrain ?? x.native_grain ?? 'day'
}

// ===== FUNCTIONS =============================================================
/**
 * Resolves what applies to a chart now. Reads only type and data, so a
 * whole chart fits as it is.
 * @param chart Type and data of the chart.
 * @param fields Fields of the chart's dataset.
 * @returns Fields, aggregation, color, grain, order and what is missing.
 */
export function resolveChartData(
  chart: { type: ChartType; data: ChartData },
  fields: DataField[],
): ResolvedChartData {
  const { data } = chart
  const type = getChartTypeDefinition(chart.type)
  const chartFields = getChartFields(type, data.encoding, fields)
  const isAggregated = type.dataMode === 'aggregated'
  const valueField = isAggregated
    ? (chartFields.y ?? chartFields.x)
    : chartFields.y
  const aggregations = isAggregated ? getAggregations(valueField) : []
  const colorMode = getColorMode(type, chartFields.color)
  const hasOrder =
    isAggregated &&
    chartFields.x !== undefined &&
    isCategoryField(chartFields.x)
  return {
    type,
    fields: chartFields,
    valueField,
    aggregation: isAggregated
      ? aggregations.includes(data.aggregation)
        ? data.aggregation
        : 'count'
      : null,
    aggregations,
    colorMode,
    colorAggregation:
      isAggregated && colorMode === 'continuous' ? data.colorAggregation : null,
    timeGrain: getTimeGrain(type, data, chartFields.x),
    order: hasOrder ? { sort: data.sort, limit: data.limit } : null,
    missing: type.encodings.filter(({ key, required }) => {
      return required && !chartFields[key]
    }),
  }
}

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
