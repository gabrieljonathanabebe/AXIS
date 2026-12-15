import type {
  ContainerFormatElement,
  ObjectBase,
  TitleFormatElement,
} from '@/legacy/objects/object'
import type { GroupAggregation } from '@/legacy/queries/types'
import type { NumberFormat } from '@/legacy/shared/format/valueFormats'
import type { TextStyle } from '@/legacy/shared/textStyle'

// ===== OBJECT ================================================================
export type CardInstance = ObjectBase & {
  kind: 'card'
  spec: CardSpec
}

/** What adds a card; it starts empty and counts all rows. */
export type CardTemplate = { kind: 'card' }

export type CardSpec = {
  data: CardDataSpec
  appearance: CardAppearanceSpec
}

// ===== DATA ==================================================================
/** What the card aggregates; without a field it counts the rows. */
export type CardDataSpec = {
  field: string | null
  aggregation: GroupAggregation
}

// ===== APPEARANCE ============================================================
/** Formatting per card element; a trend or histogram adds its own entry. */
type CardAppearanceSpec = {
  selectionLabel: CardSelectionLabelAppearance
  value: CardValueAppearance
}

/** Label below the value that names the selection it is filtered by. */
export type CardSelectionLabelAppearance = {
  textStyle: Omit<TextStyle, 'textAlign'>
  visible: boolean
}

export type CardValueAppearance = {
  numberFormat: NumberFormat
  textStyle: Omit<TextStyle, 'textAlign'>
}

// ===== FORMAT ================================================================
export type CardFormatElement =
  ContainerFormatElement | TitleFormatElement | keyof CardAppearanceSpec

// ===== ACTIONS ===============================================================
/** Changes to the content of one card; the card reducer applies them. */
export type CardAction =
  | {
      type: 'card/updateAppearance'
      objectId: string
      patch: Partial<CardAppearanceSpec>
    }
  | {
      type: 'card/updateData'
      objectId: string
      patch: Partial<CardDataSpec>
    }

/** Everything the format panel changes on a card. */
export type CardActions = {
  setAppearance: <TKey extends keyof CardAppearanceSpec>(
    key: TKey,
    value: CardAppearanceSpec[TKey],
  ) => void
  setData: (patch: Partial<CardDataSpec>) => void
}
