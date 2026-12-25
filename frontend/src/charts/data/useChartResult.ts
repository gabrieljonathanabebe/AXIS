import { useQuery } from '@/shared/api/useQuery'
import { fetchChartQuery, fetchPointsQuery } from './chartsApi'
import {
  createChartQuery,
  createHighlightQuery,
  createPointsQuery,
} from './createChartQuery'

import type { Dataset } from '@/datasets/types'
import type { DataSelection } from '@/queries/selection/dataSelection'
import type {
  ChartQueryRequest,
  ChartQueryResult,
  PointsQueryResult,
} from '@/shared/api/schema'
import type { ResolvedChartData } from './resolveChartData'

// ===== TYPES =================================================================
/** An aggregated query and the dataset it runs on. */
type ChartRequest = { datasetId: string; query: ChartQueryRequest }

/** What a chart draws: its groups or its points, and what is highlighted. */
export type ChartResult = {
  result: ChartQueryResult | null
  highlight: ChartQueryResult | null
  points: PointsQueryResult | null
  isLoading: boolean
  error: string | null
}

// ===== HELPERS ===============================================================
/**
 * Loads an aggregated query on its dataset.
 * @param request Dataset and query.
 * @returns One point per group.
 */
function loadChartQuery({
  datasetId,
  query,
}: ChartRequest): Promise<ChartQueryResult> {
  return fetchChartQuery(datasetId, query)
}

// ===== HOOK ==================================================================
/**
 * Loads what a chart draws. Aggregated charts load their groups and, with
 * a selection, the highlighted part; charts of points load their rows.
 * Queries that do not apply stay idle.
 * @param dataset Dataset of the chart, or null without one.
 * @param data Resolved data of the chart.
 * @param selection Active selection, or null when nothing is selected.
 * @returns Groups, highlight, points, and whether it loads or failed.
 */
export function useChartResult(
  dataset: Dataset | null,
  data: ResolvedChartData,
  selection: DataSelection | null,
): ChartResult {
  const query = createChartQuery(data)
  const base = useQuery({
    errorMessage: 'Chart query failed.',
    load: loadChartQuery,
    request: dataset && query ? { datasetId: dataset.id, query } : null,
  })
  const highlightQuery = createHighlightQuery(data, selection, base.result)
  const highlight = useQuery({
    errorMessage: 'Highlight query failed.',
    load: loadChartQuery,
    request:
      dataset && highlightQuery
        ? { datasetId: dataset.id, query: highlightQuery }
        : null,
  })
  const pointsQuery = dataset
    ? createPointsQuery(data, dataset.fields, selection)
    : null
  const points = useQuery({
    errorMessage: 'Points could not be loaded.',
    keepPreviousResult: true,
    load: (request: { datasetId: string; fields: string[] }) => {
      return fetchPointsQuery(request.datasetId, { fields: request.fields })
    },
    request:
      dataset && pointsQuery
        ? { datasetId: dataset.id, fields: pointsQuery.fields }
        : null,
  })
  return {
    result: base.result,
    highlight: highlight.result,
    points: points.result,
    isLoading: base.isLoading || (points.isLoading && !points.result),
    error: base.error ?? points.error,
  }
}
