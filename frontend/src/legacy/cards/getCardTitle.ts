import { getAggregatedLabel } from '@/legacy/queries/aggregations'

import type { CardDataSpec } from './types'

/**
 * Names a card after what it aggregates, like a chart's value axis.
 * @param data Field and aggregation of the card.
 * @returns E.g. "Count of country", or "Count of rows" without a field.
 */
export function getDefaultCardTitle({
  aggregation,
  field,
}: CardDataSpec): string {
  return getAggregatedLabel(field ?? 'rows', aggregation)
}
