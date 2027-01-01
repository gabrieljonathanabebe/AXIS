import { Hash } from 'lucide-react'

import {
  ALIGNMENT_OPTIONS,
  VERTICAL_ALIGNMENT_OPTIONS,
} from '@/shared/blocks/alignment'
import { NUMBER_FORMAT_GROUP_FORM } from '@/shared/blocks/numberFormat'
import { TEXT_STYLE_GROUP_FORM } from '@/shared/blocks/textStyle'
import { toTitleText } from '@/shared/blocks/title'

import type { Alignment } from '@/shared/blocks/alignment'
import type { NumberFormat } from '@/shared/blocks/numberFormat'
import type { TextStyle } from '@/shared/blocks/textStyle'
import type { Title } from '@/shared/blocks/title'
import type { AnyFormContext } from '@/shared/ui/form/Control'
import type { GroupForm } from '@/shared/ui/form/Group'
import type { SectionForm } from '@/shared/ui/form/Section'

// ===== TYPES =================================================================
/**
 * The line below a value that says what the number is; `text` null names
 * the data, e.g. "Sum of revenue". It stands as the value does and breaks
 * into lines when it is long.
 */
export type CardCaption = Pick<Title, 'text' | 'textStyle' | 'visible'>

/**
 * How the value of a card looks. Both alignments place the value and its
 * caption together, below the title of the card.
 */
export type CardValue = {
  alignment: Alignment
  caption: CardCaption
  numberFormat: NumberFormat
  textStyle: TextStyle
  verticalAlignment: Alignment
}

// ===== FORM ==================================================================
/** Edits a caption: its text as that of a title, then how it looks. */
const CAPTION_GROUP_FORM: GroupForm<CardCaption> = {
  controls: {
    text: { kind: 'text', label: 'Text', toValue: toTitleText },
    textStyle: { form: TEXT_STYLE_GROUP_FORM, kind: 'group' },
  },
  eye: 'visible',
  rows: [['text'], ['textStyle']],
}

/**
 * Edits the value of a card: where it stands, how it looks, how the
 * number reads, then the caption below. Its text is larger than others.
 */
export const VALUE_SECTION_FORM: SectionForm<
  CardValue,
  AnyFormContext,
  'value'
> = {
  groups: [
    {
      form: {
        controls: {
          alignment: {
            kind: 'segmented',
            label: 'Horizontal alignment',
            options: ALIGNMENT_OPTIONS,
          },
          verticalAlignment: {
            kind: 'segmented',
            label: 'Vertical alignment',
            options: VERTICAL_ALIGNMENT_OPTIONS,
          },
        },
        rows: [
          { keys: ['alignment', 'verticalAlignment'], label: 'Alignment' },
        ],
      },
      title: 'Alignment',
    },
    {
      form: TEXT_STYLE_GROUP_FORM,
      key: 'textStyle',
      limits: { fontSize: { max: 96, min: 16 } },
      title: 'Text',
    },
    {
      form: NUMBER_FORMAT_GROUP_FORM,
      key: 'numberFormat',
      title: 'Number format',
    },
    { form: CAPTION_GROUP_FORM, key: 'caption', title: 'Caption' },
  ],
  icon: Hash,
  key: 'value',
  title: 'Value',
}
