import type { DataField } from '@/legacy/datasets/types'
import type { ObjectDropSlot } from '@/legacy/objects/object'
import type { CardAction, CardInstance } from './types'

// ===== FUNCTIONS =============================================================
/**
 * Lists the one drop slot of a card: its value, with the field it holds.
 * @param card Card the field is dragged over.
 * @returns The value slot; every field fits there.
 */
export function getCardDropSlots(card: CardInstance): ObjectDropSlot[] {
  return [
    { currentFieldName: card.spec.data.field, key: 'value', label: 'Value' },
  ]
}

/**
 * Puts a dropped field on a card with the aggregation its role suggests,
 * e.g. the sum of Revenue or the count of Country.
 * @param cardId Card the field was dropped on.
 * @param _slot Key of the slot; a card has only its value.
 * @param field Dropped field.
 * @returns The action that changes the data of the card.
 */
export function dropCardField(
  cardId: string,
  _slot: string,
  field: DataField,
): CardAction {
  return {
    type: 'card/updateData',
    objectId: cardId,
    patch: {
      field: field.name,
      aggregation: field.semantic_role === 'measure' ? 'sum' : 'count',
    },
  }
}
