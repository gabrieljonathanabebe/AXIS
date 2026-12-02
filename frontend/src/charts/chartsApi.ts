import { postJson } from '@/shared/api/client'

import type {
  ChartQueryRequest,
  ChartQueryResult,
  PointsQueryRequest,
  PointsQueryResult,
} from '@/shared/api/schema'

export type {
  ChartQueryPoint,
  ChartQueryRequest,
  ChartQueryResult,
  PointsQueryRequest,
  PointsQueryResult,
} from '@/shared/api/schema'

/**
 * Loads the groups of an aggregated chart.
 * @param datasetId Dataset the chart reads from.
 * @param query Encoding, aggregations, filters and order of the chart.
 * @returns One point per group.
 */
export function fetchChartQuery(
  datasetId: string,
  query: ChartQueryRequest,
): Promise<ChartQueryResult> {
  return postJson<ChartQueryResult>(`/datasets/${datasetId}/chart-query`, query)
}

/**
 * Loads the single rows of a scatter chart.
 * @param datasetId Dataset the chart reads from.
 * @param query Fields to load.
 * @returns The rows, sampled if large, and the row count of the dataset.
 */
export function fetchPointsQuery(
  datasetId: string,
  query: PointsQueryRequest,
): Promise<PointsQueryResult> {
  return postJson<PointsQueryResult>(
    `/datasets/${datasetId}/points-query`,
    query,
  )
}
