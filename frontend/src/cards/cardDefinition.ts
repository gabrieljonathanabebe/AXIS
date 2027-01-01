import { RectangleHorizontal } from 'lucide-react'

import { AGGREGATION_CONTROL_FORM } from '@/queries/aggregations'
import { DEFAULT_NUMBER_FORMAT } from '@/shared/blocks/numberFormat'
import { DEFAULT_TITLE } from '@/shared/blocks/title'
import { resolveCardAppearance } from './appearance/resolveCardAppearance'
import { VALUE_SECTION_FORM } from './appearance/value/value'
import CardContent from './CardContent'
import { getCardFieldSlots, setCardField } from './data/cardFieldSlots'
import { getDefaultCardTitle } from './data/getCardTitle'
import { resolveCardData } from './data/resolveCardData'

import type { Aggregation } from '@/queries/aggregations'
import type {
  VisualBase,
  VisualDefinition,
  VisualTypeDefinition,
} from '@/visuals/definition/visualDefinition'
import type { CardValue } from './appearance/value/value'
import type { ResolvedCardData } from './data/resolveCardData'

// ===== TYPES OF CARDS ========================================================
/** Every type of card; for now one that shows a single number. */
export type CardType = 'singleValue'

/** The types of cards with name and icon, each a button in the picker. */
export const cardTypeDefinitions = {
  singleValue: { icon: RectangleHorizontal, label: 'Single value' },
} satisfies Record<CardType, VisualTypeDefinition>

// ===== DATA ==================================================================
/**
 * What a card reads and how it sums it up; `field` null counts the rows.
 * Stored as set: what applies now says `resolveCardData` (M1).
 */
export type CardData = {
  datasetId: string | null
  field: string | null
  aggregation: Aggregation
}

/**
 * Data of a new card: it counts rows until it gets a field, then sums up
 * a measure and counts anything else.
 */
export const DEFAULT_CARD_DATA: CardData = {
  datasetId: null,
  field: null,
  aggregation: 'sum',
}

// ===== APPEARANCE ============================================================
/**
 * How a card looks, one part per section of the Format tab. Colors that
 * are null come from the style when read (`resolveCardAppearance`).
 */
export type CardAppearance = { value: CardValue }

/** Look of a new card: a large, short number and a quiet line below. */
export const DEFAULT_CARD_APPEARANCE: CardAppearance = {
  value: {
    alignment: 'start',
    caption: {
      text: null,
      textStyle: { ...DEFAULT_TITLE.textStyle, fontSize: 12 },
      visible: true,
    },
    numberFormat: { ...DEFAULT_NUMBER_FORMAT, compact: true },
    textStyle: {
      color: { hex: null, opacity: 1 },
      fontFace: 'semibold',
      fontSize: 40,
    },
    verticalAlignment: 'start',
  },
}

// ===== CARD ==================================================================
/** A card: its type, what it reads and how it looks (2.1). */
export type Card = VisualBase & {
  kind: 'card'
  type: CardType
  data: CardData
  appearance: CardAppearance
}

// ===== DEFINITION ============================================================
/**
 * Blueprint of a card (4.1): its types, defaults, content, the section of
 * the Format tab and its one field slot. Container and title get their
 * sections with the other kinds (8.4).
 */
export const cardDefinition: VisualDefinition<Card, ResolvedCardData> = {
  kind: 'card',
  label: 'Card',
  pluralLabel: 'Cards',
  icon: RectangleHorizontal,
  types: cardTypeDefinitions,
  defaultSize: { height: 16, width: 15 },
  minSize: { height: 15, width: 10 },
  defaultData: DEFAULT_CARD_DATA,
  defaultAppearance: DEFAULT_CARD_APPEARANCE,
  resolveData: resolveCardData,
  resolveAppearance: resolveCardAppearance,
  getDefaultTitle: getDefaultCardTitle,
  Content: CardContent,
  sections: [VALUE_SECTION_FORM],
  setup: [],
  slotSettings: { aggregation: AGGREGATION_CONTROL_FORM },
  getFieldSlots: getCardFieldSlots,
  setField: setCardField,
}
