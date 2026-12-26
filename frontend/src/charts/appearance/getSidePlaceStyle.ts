import { getSideOrientation } from '@/shared/blocks/anchor'

import type { CSSProperties } from 'react'
import type { Anchor, Side } from '@/shared/blocks/anchor'

// ===== FUNCTION ==============================================================
/**
 * Place of a part next to the plot, e.g. the legend or the color scale:
 * the area of its side, lined up with the plot by the plot insets and
 * moved along the side by its alignment.
 * @param anchor Side and alignment of the part.
 * @param plotInsets Room the plot leaves on each side of the canvas.
 * @returns Grid area, padding and alignment as inline style.
 */
export function getSidePlaceStyle(
  { alignment, side }: Anchor,
  plotInsets: Record<Side, number>,
): CSSProperties {
  if (getSideOrientation(side) === 'vertical') {
    return {
      alignItems: alignment,
      gridArea: side,
      paddingBottom: plotInsets.bottom,
      paddingTop: plotInsets.top,
    }
  }
  return {
    gridArea: side,
    justifyItems: alignment,
    paddingLeft: plotInsets.left,
    paddingRight: plotInsets.right,
  }
}
