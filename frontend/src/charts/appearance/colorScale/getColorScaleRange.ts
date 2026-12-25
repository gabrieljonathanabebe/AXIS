import { getNumericDomain } from '@/charts/getNumericDomain'

import type { DataColor } from '@/charts/appearance/marks/dataColor'
import type { ResolvedChartData } from '@/charts/data/resolveChartData'
import type { ChartResult } from '@/charts/data/useChartResult'
import type { NumericDomain } from '@/charts/getNumericDomain'

// ===== TYPES =================================================================
type ColorScaleRangeParams = {
  data: ResolvedChartData
  result: ChartResult
  scale: DataColor['scale']
}

// ===== HELPERS ===============================================================
/**
 * Values a continuous color field gives the marks: one per bar or line
 * point of an aggregated chart, one per point of a chart of points.
 * @param data Resolved data of the chart.
 * @param result What the queries of the chart returned.
 * @returns The values, or null when no continuous field colors the marks.
 */
function getColorValues(
  data: ResolvedChartData,
  result: ChartResult,
): unknown[] | null {
  const colorField = data.fields.color
  if (!colorField || data.colorMode !== 'continuous') {
    return null
  }
  if (data.type.dataMode === 'aggregated') {
    return (result.result?.points ?? []).map((point) => point.color_value)
  }
  return (result.points?.rows ?? []).map((row) => row[colorField.name])
}

// ===== FUNCTION ==============================================================
/**
 * Range of the continuous color scale: the set minimum and maximum, else
 * those of the color values. The plot colors the marks by it and the
 * HTML scale labels its ends with it, so both always agree.
 * @param params Resolved data, query results and the scale of the marks.
 * @returns Minimum and maximum, or null without a continuous color field
 *   or without numeric values.
 */
export function getColorScaleRange({
  data,
  result,
  scale,
}: ColorScaleRangeParams): NumericDomain | null {
  const values = getColorValues(data, result)
  const domain = values ? getNumericDomain(values) : null
  if (!domain) {
    return null
  }
  const start = scale.min ?? domain.min
  const end = scale.max ?? domain.max
  return { max: end <= start ? start + 1 : end, min: start }
}
