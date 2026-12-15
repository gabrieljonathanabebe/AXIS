import { RectangleHorizontal } from 'lucide-react'

import { takeStyleColors } from '@/legacy/shared/takeStyleColors'
import { dropCardField, getCardDropSlots } from './cardDropSlots'
import { cardFormatElements } from './cardFormatElements'
import CardContent from './CardItem'
import { reduceCard } from './cardReducer'
import { createCardActions } from './createCardActions'
import { createCardInstance, createDefaultCardSpec } from './createCardInstance'
import { getDefaultCardTitle } from './getCardTitle'

import type { ObjectDefinition } from '@/legacy/objects/object'
import type {
  CardAction,
  CardActions,
  CardFormatElement,
  CardInstance,
  CardTemplate,
} from './types'

/** Blueprint of the card object: sizes, picker option, defaults. */
export const cardObject = {
  defaultSize: { height: 7, width: 6 },
  group: 'cards',
  kind: 'card',
  label: 'card',
  minSize: { height: 5, width: 4 },
  options: [
    {
      addLabel: 'Add card',
      icon: RectangleHorizontal,
      label: 'Card',
      template: { kind: 'card' },
    },
  ],
  create: (_template, place, style) => createCardInstance({ place, style }),
  restyle: (card, style) => {
    return {
      type: 'card/updateAppearance',
      objectId: card.id,
      patch: takeStyleColors(
        card.spec.appearance,
        createDefaultCardSpec(style).appearance,
      ),
    }
  },
  getDefaultTitle: (card) => getDefaultCardTitle(card.spec.data),
  Content: CardContent,
  getDropSlots: getCardDropSlots,
  dropField: dropCardField,
  createActions: createCardActions,
  formatElements: cardFormatElements,
  reduce: reduceCard,
} satisfies ObjectDefinition<
  CardInstance,
  CardTemplate,
  CardAction,
  CardActions,
  CardFormatElement
>
