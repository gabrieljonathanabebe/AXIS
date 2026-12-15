import { updateSpecPart } from '@/legacy/objects/object'

import type { CardAction, CardInstance } from './types'

/**
 * Applies a change to the content of a card.
 * @param card Card to change.
 * @param action Change of its data or formatting.
 * @returns The changed card.
 */
export function reduceCard(
  card: CardInstance,
  action: CardAction,
): CardInstance {
  switch (action.type) {
    case 'card/updateAppearance':
      return updateSpecPart(card, 'appearance', action.patch)
    case 'card/updateData':
      return updateSpecPart(card, 'data', action.patch)
  }
}
