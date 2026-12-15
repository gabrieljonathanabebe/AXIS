import { getObjectFormatHintProps } from '@/legacy/objects/elementRect'
import {
  formatSelectionLabel,
  getSelectionQueryFilters,
} from '@/legacy/queries/selection/dataSelection'
import {
  createNumberFormatter,
  formatCompactNumber,
} from '@/legacy/shared/format/formatNumber'
import { getTextStyleCss } from '@/legacy/shared/textStyle'
import { useCardQuery } from './useCardQuery'

import type { ObjectContentProps } from '@/legacy/objects/object'
import type { DataSelection } from '@/legacy/queries/selection/types'
import type {
  CardFormatElement,
  CardInstance,
  CardValueAppearance,
} from './types'

// ===== HELPERS ===============================================================
/**
 * Formats the value of a card; auto keeps large numbers short.
 * @param value Aggregated value, or null when no row has one.
 * @param appearance Appearance of the value, with its number format.
 * @returns The text the card shows, a dash for no value.
 */
function formatCardValue(
  value: number | null,
  { numberFormat }: CardValueAppearance,
): string {
  if (value === null) {
    return '–'
  }
  return numberFormat.style === 'auto'
    ? formatCompactNumber(value)
    : createNumberFormatter(numberFormat)(value)
}

/**
 * Names the selection below the card value, e.g. "United States". A
 * brushed range only says "Filtered"; its full text would be long and
 * restless.
 * @param selection Current selection, or null.
 * @returns The hint, empty without a selection.
 */
function getSelectionHint(selection: DataSelection | null): string {
  if (!selection) {
    return ''
  }
  if (selection.filters.some(({ kind }) => kind === 'range')) {
    return 'Filtered'
  }
  return formatSelectionLabel(selection)
}

// ===== COMPONENT =============================================================
/**
 * Shows the content of a card inside its object frame: the aggregated
 * value, below the title when it is shown. The value follows the
 * selection, a label below names it. Each element reports itself as
 * format hint.
 */
function CardContent({
  datasetId,
  object: card,
  selection,
  onFormatHint,
}: ObjectContentProps<CardInstance, CardFormatElement>) {
  const { selectionLabel, value } = card.spec.appearance
  const query = useCardQuery(
    datasetId,
    card.spec.data,
    getSelectionQueryFilters(selection),
  )
  const cardValue = query.result?.value ?? null

  return (
    <div
      className={
        card.container.title.visible ? 'card-item has-title' : 'card-item'
      }
    >
      <div className="card-item-body">
        <span
          className="card-item-value"
          style={getTextStyleCss(value.textStyle)}
          {...getObjectFormatHintProps('value', onFormatHint)}
        >
          {query.isLoading && !query.result
            ? '…'
            : formatCardValue(cardValue, value)}
        </span>
        {selectionLabel.visible ? (
          <span
            className="card-item-selection"
            style={getTextStyleCss(selectionLabel.textStyle)}
            {...getObjectFormatHintProps('selectionLabel', onFormatHint)}
          >
            {getSelectionHint(selection)}
          </span>
        ) : null}
      </div>
    </div>
  )
}

export default CardContent
