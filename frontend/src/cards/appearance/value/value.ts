import { Hash } from 'lucide-react'

import { ALIGNMENT_OPTIONS } from '@/shared/blocks/alignment'
import { NUMBER_FORMAT_GROUP_FORM } from '@/shared/blocks/numberFormat'
import { TEXT_STYLE_GROUP_FORM } from '@/shared/blocks/textStyle'
import { TITLE_GROUP_FORM } from '@/shared/blocks/title'

import type { Alignment } from '@/shared/blocks/alignment'
import type { NumberFormat } from '@/shared/blocks/numberFormat'
import type { TextStyle } from '@/shared/blocks/textStyle'
import type { Title } from '@/shared/blocks/title'
import type { AnyFormContext } from '@/shared/ui/form/Control'
import type { SectionForm } from '@/shared/ui/form/Section'

// ===== TYPES =================================================================
/**
 * How the value of a card looks. `caption` is the line below that says
 * what the number is; its text null names the data, e.g. "Sum of revenue".
 */
export type CardValue = {
  alignment: Alignment
  caption: Title
  numberFormat: NumberFormat
  textStyle: TextStyle
}

// ===== FORM ==================================================================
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
            label: 'Alignment',
            options: ALIGNMENT_OPTIONS,
          },
        },
        rows: [['alignment']],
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
    { form: TITLE_GROUP_FORM, key: 'caption', title: 'Caption' },
  ],
  icon: Hash,
  key: 'value',
  title: 'Value',
}
