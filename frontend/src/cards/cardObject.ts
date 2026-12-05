import { RectangleHorizontal } from 'lucide-react'

import { reduceCard } from './cardReducer'
import { createCardInstance } from './createCardInstance'
import { getDefaultCardTitle } from './getCardTitle'

import type { ObjectDefinition } from '@/objects/object'
import type { CardAction, CardInstance, CardTemplate } from './types'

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
  getDefaultTitle: (card) => getDefaultCardTitle(card.spec.data),
  reduce: reduceCard,
} satisfies ObjectDefinition<CardInstance, CardTemplate, CardAction>
