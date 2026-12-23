import type { Aggregation } from '@/queries/aggregations'
import type { TimeGrain } from '@/shared/api/schema'
import type { ChartEncoding } from './chartTypeDefinitions'
import type { ChartLimit, ChartSort } from './data/order'

// ===== DATA ==================================================================
/**
 * What a chart reads and how it sums it up; the query is derived from it.
 * Stored as set: what applies now says `resolveChartData` (M1).
 */
export type ChartData = {
  datasetId: string | null
  encoding: ChartEncoding
  aggregation: Aggregation
  colorAggregation: Aggregation
  timeGrain: TimeGrain | null
  sort: ChartSort
  limit: ChartLimit | null
}

/** Data of a new chart: no dataset, no fields, sorted by value. */
export const DEFAULT_CHART_DATA: ChartData = {
  datasetId: null,
  encoding: {},
  aggregation: 'sum',
  colorAggregation: 'mean',
  timeGrain: null,
  sort: { by: 'value', direction: 'desc' },
  limit: null,
}
