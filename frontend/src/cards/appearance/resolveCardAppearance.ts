import { fillTextStyle } from '@/shared/blocks/textStyle'
import { fillTitle } from '@/shared/blocks/title'

import type { Card, CardAppearance } from '@/cards/cardDefinition'
import type { ResolvedStyle } from '@/style/resolveStyle'

/**
 * Fills in the text colors a card leaves to the style; a color of its own
 * wins. The caption is muted, as it only explains the number (11.5).
 * @param card Card as stored; only its appearance counts.
 * @param style Resolved style of the dashboard.
 * @returns The appearance to draw and to show behind Auto.
 */
export function resolveCardAppearance(
  { appearance: { value } }: Pick<Card, 'appearance'>,
  { colors }: ResolvedStyle,
): CardAppearance {
  return {
    value: {
      ...value,
      caption: fillTitle(value.caption, colors.textMuted),
      textStyle: fillTextStyle(value.textStyle, colors.text),
    },
  }
}
