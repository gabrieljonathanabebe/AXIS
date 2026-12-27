import { RectangleHorizontal } from 'lucide-react'

import { DEFAULT_NUMBER_FORMAT } from '@/shared/blocks/numberFormat'
import { DEFAULT_TITLE } from '@/shared/blocks/title'

import type { Aggregation } from '@/queries/aggregations'
import type {
  VisualBase,
  VisualTypeDefinition,
} from '@/visuals/definition/visualDefinition'
import type { CardValue } from './appearance/value/value'

// ===== TYPES OF CARDS ========================================================
/** Every type of card; for now one that shows a single number. */
export type CardType = 'singleValue'

/** The types of cards with name and icon, each a tile in the picker. */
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
      ...DEFAULT_TITLE,
      textStyle: { ...DEFAULT_TITLE.textStyle, fontSize: 13 },
    },
    numberFormat: { ...DEFAULT_NUMBER_FORMAT, compact: true },
    textStyle: {
      color: { hex: null, opacity: 1 },
      fontFace: 'bold',
      fontSize: 40,
    },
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
