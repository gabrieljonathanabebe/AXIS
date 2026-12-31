import { getAggregatedLabel } from '@/queries/aggregations'
import { formatSelectionLabel } from '@/queries/selection/dataSelection'

import type { DataSelection } from '@/queries/selection/dataSelection'
import type { ResolvedCardData } from './resolveCardData'

// ===== HELPERS ===============================================================
/**
 * Names a selection in front of a caption, e.g. "Germany". A drawn range
 * only says "Filtered"; its full text would be long and restless.
 * @param selection Active selection.
 * @returns The name of the selection.
 */
function getSelectionHint(selection: DataSelection): string {
  const hasRange = selection.filters.some(({ kind }) => kind === 'range')
  return hasRange ? 'Filtered' : formatSelectionLabel(selection)
}

// ===== FUNCTIONS =============================================================
/**
 * Default title of a card: the field alone, as the caption already names
 * the aggregation.
 * @param data Resolved data of the card.
 * @returns E.g. "revenue", or "Rows" without a field.
 */
export function getDefaultCardTitle({ field }: ResolvedCardData): string {
  return field?.name ?? 'Rows'
}

/**
 * Default caption of a card: what its number is.
 * @param data Resolved data of the card.
 * @returns E.g. "Sum of revenue", or "Count of rows" without a field.
 */
export function getDefaultCardCaption({
  aggregation,
  field,
}: ResolvedCardData): string {
  return getAggregatedLabel(field?.name ?? 'rows', aggregation)
}

/**
 * Caption a card shows. An active selection always stands in front, also
 * of an own text, so a filtered number never looks like the total.
 * @param caption Text of the caption, its own or the default.
 * @param selection Active selection, or null when nothing is selected.
 * @returns E.g. "Germany · Sum of revenue".
 */
export function getCardCaption(
  caption: string,
  selection: DataSelection | null,
): string {
  return selection ? `${getSelectionHint(selection)} · ${caption}` : caption
}
