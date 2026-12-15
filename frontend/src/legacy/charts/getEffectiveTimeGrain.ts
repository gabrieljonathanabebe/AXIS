import type { DataField } from '@/legacy/datasets/types'
import type { TimeGrain } from '@/legacy/shared/format/valueFormats'
import type { AxisLabelsAppearance, ChartDataSpec } from './types'

/**
 * Dates of the X axis: the grain they are grouped by, if any, and whether
 * the X field holds dates.
 */
export type DateAxis = {
  grain: TimeGrain | null
  hasDateField: boolean
}

/**
 * Whether a field holds dates; decided by the physical type, since only
 * dates can be truncated, whatever role the field has.
 * @param field Field of the dataset.
 * @returns True for date and datetime fields.
 */
export function isDateField(field: DataField): boolean {
  return field.physical_type === 'date' || field.physical_type === 'datetime'
}

/**
 * Whether axis labels show dates: chosen as Date, or a date field with the
 * auto format, since numbers make no sense for dates.
 * @param labels Number format and value type of the labels.
 * @param hasDateField Whether the field on the axis holds dates.
 * @returns True if the labels are formatted as dates.
 */
export function showsDateLabels(
  labels: Pick<AxisLabelsAppearance, 'numberFormat' | 'valueType'>,
  hasDateField: boolean,
): boolean {
  return (
    labels.valueType === 'date' ||
    (hasDateField && labels.numberFormat.style === 'auto')
  )
}

/**
 * Time grain the chart groups its X dates by: the chosen grain, else the
 * native grain of the X field, else days.
 * @param data Data spec of the chart.
 * @param fields Fields of the dataset.
 * @returns The grain, or null if X holds no dates or the chart shows
 * single rows instead of groups.
 */
export function getEffectiveTimeGrain(
  data: ChartDataSpec,
  fields: DataField[],
): TimeGrain | null {
  if (data.aggregation === 'none') {
    return null
  }
  const xField = fields.find((field) => field.name === data.encoding.x)
  if (!xField || !isDateField(xField)) {
    return null
  }
  return data.timeGrain ?? xField.native_grain ?? 'day'
}

/**
 * Dates of the X axis for its labels, e.g. order_date grouped by month →
 * month, holds dates; a text field → no grain, no dates.
 * @param data Data spec of the chart.
 * @param fields Fields of the dataset.
 * @returns Grain of the X dates and whether the X field holds dates.
 */
export function getDateAxis(
  data: ChartDataSpec,
  fields: DataField[],
): DateAxis {
  const xField = fields.find((field) => field.name === data.encoding.x)
  return {
    grain: getEffectiveTimeGrain(data, fields),
    hasDateField: xField !== undefined && isDateField(xField),
  }
}
