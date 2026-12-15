import CardSelectionGroup from './CardSelectionGroup'
import CardValueElement from './CardValueElement'
import { getCardAggregations } from './getCardAggregations'

import type { ObjectFormatElementEntry } from '@/legacy/objects/object'
import type { CardActions, CardFormatElement, CardInstance } from './types'

// ===== TYPES =================================================================
/** One element of a card in the format panel. */
type CardFormatElementEntry = ObjectFormatElementEntry<
  CardInstance,
  CardActions,
  CardFormatElement
>

// ===== TABLE =================================================================
/**
 * Elements of a card in the format panel: the value, with the label of
 * the selection as its group.
 */
export const cardFormatElements = {
  value: {
    label: 'Value',
    groups: ['selectionLabel'],
    render: ({ actions, fields, object: card }) => {
      const { appearance, data } = card.spec
      return (
        <>
          <CardValueElement
            aggregation={data.aggregation}
            aggregations={getCardAggregations(
              fields.find((field) => field.name === data.field),
            )}
            value={appearance.value}
            onAggregationChange={(aggregation) =>
              actions.setData({ aggregation })
            }
            onChange={(value) => actions.setAppearance('value', value)}
          />
          <CardSelectionGroup
            value={appearance.selectionLabel}
            onChange={(value) => actions.setAppearance('selectionLabel', value)}
          />
        </>
      )
    },
  },
} satisfies Partial<Record<CardFormatElement, CardFormatElementEntry>>
