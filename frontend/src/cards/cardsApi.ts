import { postJson } from '@/shared/api/client'

import type { CardQueryRequest, CardQueryResult } from '@/shared/api/schema'

export type { CardQueryResult } from '@/shared/api/schema'

/**
 * Loads the aggregated value of a card.
 * @param datasetId Dataset the card reads from.
 * @param query Field, aggregation and filters of the card.
 * @returns The value; null if no row has one.
 */
export function fetchCardQuery(
  datasetId: string,
  query: CardQueryRequest,
): Promise<CardQueryResult> {
  return postJson<CardQueryResult>(`/datasets/${datasetId}/card-query`, query)
}
