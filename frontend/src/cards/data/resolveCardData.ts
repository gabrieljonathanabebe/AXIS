import { getAggregations } from '@/queries/aggregations'

import type { Card } from '@/cards/cardDefinition'
import type { DataField } from '@/datasets/types'
import type { Aggregation } from '@/queries/aggregations'

// ===== TYPES =================================================================
/**
 * What applies to a card now, derived from its data and fields; query,
 * title, caption and slot read only this. Without a field it counts rows.
 */
export type ResolvedCardData = {
  field: DataField | undefined
  aggregation: Aggregation
  aggregations: Aggregation[]
}

// ===== FUNCTION ==============================================================
/**
 * Resolves what applies to a card now: the chosen aggregation when its
 * field allows it, else the count.
 * @param card Card as stored; only its data counts.
 * @param fields Fields of the card's dataset.
 * @returns The field, its aggregation and those it allows.
 */
export function resolveCardData(
  { data }: Pick<Card, 'data'>,
  fields: DataField[],
): ResolvedCardData {
  const field = fields.find(({ name }) => name === data.field)
  const aggregations = getAggregations(field)
  return {
    field,
    aggregation: aggregations.includes(data.aggregation)
      ? data.aggregation
      : 'count',
    aggregations,
  }
}
