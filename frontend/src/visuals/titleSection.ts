import { Type } from 'lucide-react'

import { fillTitle, TITLE_GROUP_FORM } from '@/shared/blocks/title'

import type { Title } from '@/shared/blocks/title'
import type { AnyFormContext } from '@/shared/ui/form/Control'
import type { SectionForm } from '@/shared/ui/form/Section'
import type { ResolvedStyle } from '@/style/resolveStyle'

/**
 * Gives the title of a visual its default text and the color of the style.
 * @param title Title as stored.
 * @param defaultText Text of its kind, e.g. "Sum of revenue by month".
 * @param style Resolved style of the dashboard.
 * @returns The title to draw and to show behind Auto.
 */
export function resolveTitle(
  title: Title,
  defaultText: string,
  { colors }: ResolvedStyle,
): Title {
  return fillTitle(title, defaultText, colors.text)
}

/** Edits the title of any visual; one block, so its group has no head. */
export const TITLE_SECTION_FORM: SectionForm<Title, AnyFormContext, 'title'> = {
  eye: 'visible',
  groups: [
    {
      form: {
        controls: TITLE_GROUP_FORM.controls,
        rows: TITLE_GROUP_FORM.rows,
      },
      limits: { textStyle: { fontSize: { max: 20, min: 11 } } },
      title: 'Title',
    },
  ],
  icon: Type,
  key: 'title',
  title: 'Title',
}
