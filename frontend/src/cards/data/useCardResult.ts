import { getSelectionQueryFilters } from '@/queries/selection/dataSelection'
import { useQuery } from '@/shared/api/useQuery'
import { fetchCardQuery } from './cardsApi'

import type { Dataset } from '@/datasets/types'
import type { DataSelection } from '@/queries/selection/dataSelection'
import type { CardQueryRequest, CardQueryResult } from '@/shared/api/schema'
import type { Query } from '@/shared/api/useQuery'
import type { ResolvedCardData } from './resolveCardData'

/**
 * Loads the value of a card, filtered by the selection. The previous
 * value stays while the next one loads, so a click in a chart does not
 * blank the card.
 * @param dataset Dataset of the card, or null without one.
 * @param data Resolved data of the card.
 * @param selection Active selection, or null when nothing is selected.
 * @returns The value, and whether it loads or failed.
 */
export function useCardResult(
  dataset: Dataset | null,
  data: ResolvedCardData,
  selection: DataSelection | null,
): Query<CardQueryResult> {
  const query: CardQueryRequest = {
    aggregation: data.aggregation,
    field: data.field?.name ?? null,
    filters: getSelectionQueryFilters(selection),
  }
  return useQuery({
    errorMessage: 'Card query failed.',
    keepPreviousResult: true,
    load: (request) => fetchCardQuery(request.datasetId, request.query),
    request: dataset ? { datasetId: dataset.id, query } : null,
  })
}
