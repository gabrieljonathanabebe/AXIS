import type { Card } from '@/cards/cardDefinition'
import type { DataField } from '@/datasets/types'
import type {
  FieldSlot,
  VisualPatch,
} from '@/visuals/definition/visualDefinition'
import type { ResolvedCardData } from './resolveCardData'

/**
 * Lists the one slot of a card, its value. Every field fits, as anything
 * can be counted; a measure fits best. The aggregation shows only when
 * there is a choice.
 * @param card Card as stored; only its field counts.
 * @param data Resolved data, for the aggregations.
 * @returns The slot in a list, as for every kind.
 */
export function getCardFieldSlots(
  { data: { field } }: Pick<Card, 'data'>,
  { aggregations }: ResolvedCardData,
): FieldSlot<Card>[] {
  return [
    {
      fieldName: field,
      fit: ({ semantic_role }) => {
        return semantic_role === 'measure' ? 'recommended' : 'supported'
      },
      key: 'field',
      label: 'Value',
      settings: aggregations.length > 1 ? ['aggregation'] : [],
    },
  ]
}

/**
 * Puts a field on a card or takes it off; the aggregation stays for the
 * next field.
 * @param _card Card as stored; nothing of it is needed.
 * @param _slot Key of the slot; a card has only one.
 * @param field Field to place, or null to count rows again.
 * @returns The change.
 */
export function setCardField(
  _card: Pick<Card, 'data'>,
  _slot: string,
  field: DataField | null,
): VisualPatch<Card> {
  return { data: { field: field?.name ?? null } }
}
