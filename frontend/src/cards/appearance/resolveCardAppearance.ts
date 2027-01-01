import { getDefaultCardCaption } from '@/cards/data/getCardTitle'
import { fillTextStyle } from '@/shared/blocks/textStyle'
import { fillTitle } from '@/shared/blocks/title'

import type { Card, CardAppearance } from '@/cards/cardDefinition'
import type { ResolvedCardData } from '@/cards/data/resolveCardData'
import type { ResolvedStyle } from '@/style/resolveStyle'

/**
 * Fills in what a card leaves to its data or the style: the default
 * caption and the text colors; what it sets itself wins. The caption is
 * muted, as it only explains the number (11.5).
 * @param card Card as stored; only its appearance counts.
 * @param data Resolved data, for the default caption.
 * @param style Resolved style of the dashboard.
 * @returns The appearance to draw and to show behind Auto.
 */
export function resolveCardAppearance(
  { appearance: { value } }: Pick<Card, 'appearance'>,
  data: ResolvedCardData,
  { colors }: ResolvedStyle,
): CardAppearance {
  return {
    value: {
      ...value,
      caption: fillTitle(
        value.caption,
        getDefaultCardCaption(data),
        colors.textMuted,
      ),
      textStyle: fillTextStyle(value.textStyle, colors.text),
    },
  }
}
