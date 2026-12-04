import { getAggregatedLabel } from '@/queries/aggregations'

import type { CardDataSpec, CardInstance } from './types'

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

/**
 * Returns the title a card shows.
 * @param card Card whose title is shown.
 * @returns The own title, or the default title without one.
 */
export function getCardTitle(card: CardInstance): string {
  return card.title.text ?? getDefaultCardTitle(card.spec.data)
}
