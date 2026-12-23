import { isCategoryField } from '@/datasets/semanticRoles'
import { getSelectionQueryFilters } from '@/queries/selection/dataSelection'

import type { DataField } from '@/datasets/types'
import type { DataSelection } from '@/queries/selection/dataSelection'
import type {
  ChartQueryRequest,
  ChartQueryResult,
  PointsQueryRequest,
} from '@/shared/api/schema'
import type { ResolvedChartData } from './resolveChartData'

// ===== HELPERS ===============================================================
/**
 * Reads the categories of a chart result.
 * @param result Result of the base query.
 * @returns X values in the order of the result, each once also with series.
 */
function getResultCategories(result: ChartQueryResult): (string | null)[] {
  return [...new Set(result.points.map((point) => point.x))]
}

// ===== FUNCTIONS =============================================================
/**
 * Builds the aggregated query of a chart. A categorical color is sent as
 * series, a color scale as color with its aggregation.
 * @param data Resolved data of the chart.
 * @returns The query, or null for points and without X or value.
 */
export function createChartQuery(
  data: ResolvedChartData,
): ChartQueryRequest | null {
  const { aggregation, fields, order, valueField } = data
  if (!aggregation || !fields.x || !valueField) {
    return null
  }
  const color = fields.color?.name ?? null
  const limit = order?.limit ?? null
  return {
    aggregation,
    categories: null,
    color: data.colorMode === 'continuous' ? color : null,
    color_aggregation: data.colorAggregation,
    filters: [],
    limit: limit ? { kind: limit.from, count: limit.count } : null,
    series: data.colorMode === 'categorical' ? color : null,
    sort: order?.sort ?? null,
    time_grain: data.timeGrain,
    x: fields.x.name,
    y: valueField.name,
  }
}

/**
 * Builds the rows query of a chart that draws points: its fields, every
 * field that is not a measure and the fields a selection filters on.
 * Other charts select on categories, so their selections need no new
 * request.
 * @param data Resolved data of the chart.
 * @param fields Fields of the dataset; all but measures are loaded up front.
 * @param selection Active selection, or null when nothing is selected.
 * @returns Fields to load, or null for aggregated charts and without X or Y.
 */
export function createPointsQuery(
  data: ResolvedChartData,
  fields: DataField[],
  selection: DataSelection | null,
): PointsQueryRequest | null {
  const { color, size, x, y } = data.fields
  if (data.type.dataMode !== 'points' || !x || !y) {
    return null
  }
  const categoryFields = fields
    .filter((field) => field.semantic_role !== 'measure')
    .map((field) => field.name)
  const selectionFields = selection?.filters.map((filter) => filter.field) ?? []
  const names = [
    x.name,
    y.name,
    size?.name,
    color?.name,
    ...categoryFields,
    ...selectionFields,
  ].filter((name): name is string => {
    return Boolean(name)
  })
  return { fields: [...new Set(names)] }
}

/**
 * Builds the highlight query of a chart: its query filtered by the
 * selection. Categories on X are taken from the base result instead of
 * sort and limit, so the highlight shows the same categories in the same
 * order.
 * @param data Resolved data of the chart.
 * @param selection Active selection, or null when nothing is selected.
 * @param result Result of the base query, or null while it loads.
 * @returns The highlight query; null without query or selection, and for
 *   categories on X while the base result loads.
 */
export function createHighlightQuery(
  data: ResolvedChartData,
  selection: DataSelection | null,
  result: ChartQueryResult | null,
): ChartQueryRequest | null {
  const query = createChartQuery(data)
  if (!query || !selection) {
    return null
  }
  const filters = getSelectionQueryFilters(selection)
  if (!data.fields.x || !isCategoryField(data.fields.x)) {
    return { ...query, filters }
  }
  if (!result) {
    return null
  }
  return {
    ...query,
    categories: getResultCategories(result),
    filters,
    limit: null,
    sort: null,
  }
}
