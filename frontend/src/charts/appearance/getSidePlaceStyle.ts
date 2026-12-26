import { getSideOrientation } from '@/shared/blocks/anchor'

import type { CSSProperties } from 'react'
import type { Anchor, Orientation, Side } from '@/shared/blocks/anchor'

// ===== FUNCTIONS =============================================================
/**
 * Padding that lines a part up with the plot: along a vertical side from
 * the top to the bottom of the plot, along a horizontal side from its
 * left to its right edge.
 * @param orientation Direction the part runs in.
 * @param plotInsets Room the plot leaves on each side of the canvas.
 * @returns The padding as inline style.
 */
export function getPlotPadding(
  orientation: Orientation,
  plotInsets: Record<Side, number>,
): CSSProperties {
  if (orientation === 'vertical') {
    return { paddingBottom: plotInsets.bottom, paddingTop: plotInsets.top }
  }
  return { paddingLeft: plotInsets.left, paddingRight: plotInsets.right }
}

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
  const orientation = getSideOrientation(side)
  const padding = getPlotPadding(orientation, plotInsets)
  if (orientation === 'vertical') {
    return { ...padding, alignItems: alignment, gridArea: side }
  }
  return { ...padding, gridArea: side, justifyItems: alignment }
}
