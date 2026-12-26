import { MessageSquareText } from 'lucide-react'

import { NUMBER_FORMAT_GROUP_FORM } from '@/shared/blocks/numberFormat'
import { SPACING_GROUP_FORM } from '@/shared/blocks/spacing'
import { SURFACE_GROUP_ENTRIES } from '@/shared/blocks/surface'
import { TEXT_STYLE_GROUP_FORM } from '@/shared/blocks/textStyle'

import type { NumberFormat } from '@/shared/blocks/numberFormat'
import type { Spacing } from '@/shared/blocks/spacing'
import type { Surface } from '@/shared/blocks/surface'
import type { TextStyle } from '@/shared/blocks/textStyle'
import type { AnyFormContext } from '@/shared/ui/form/Control'
import type { SectionForm } from '@/shared/ui/form/Section'

// ===== TYPES =================================================================
/**
 * The tooltip of a chart on its own surface: its text and how it shows
 * numbers; what it shows and when follows from the chart type.
 */
export type TooltipAppearance = Surface & {
  numberFormat: NumberFormat
  spacing: Spacing
  textStyle: TextStyle
  visible: boolean
}

// ===== FORM ==================================================================
/** Edits the tooltip: its box, then its text and number format. */
export const TOOLTIP_SECTION_FORM: SectionForm<
  TooltipAppearance,
  AnyFormContext,
  'tooltip'
> = {
  eye: 'visible',
  groups: [
    {
      form: {
        controls: { spacing: { form: SPACING_GROUP_FORM, kind: 'group' } },
        rows: [['spacing']],
      },
      limits: { spacing: { gap: { max: 24 } } },
      title: 'Layout',
    },
    ...SURFACE_GROUP_ENTRIES,
    { form: TEXT_STYLE_GROUP_FORM, key: 'textStyle', title: 'Text' },
    {
      form: NUMBER_FORMAT_GROUP_FORM,
      key: 'numberFormat',
      title: 'Number format',
    },
  ],
  icon: MessageSquareText,
  key: 'tooltip',
  title: 'Tooltip',
}
