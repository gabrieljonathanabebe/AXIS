import { getPaintCss } from './paint'

import type { GroupForm } from '@/shared/ui/form/Group'
import type { Paint } from './paint'

// ===== TYPES =================================================================
/**
 * How an area is filled, e.g. the bars of a chart. The eye hides the fill
 * and keeps its paint; the opacity is in the paint.
 */
export type Fill = { paint: Paint; visible: boolean }

// ===== CONSTANTS =============================================================
/** Paint the plus adds on top of a list: a light veil over those below. */
export const NEW_PAINT: Paint = { hex: '#FFFFFF', kind: 'solid', opacity: 0.1 }

// ===== FUNCTIONS =============================================================
/**
 * Adds a paint on top of the paints of an area, as the first row.
 * @param paints Paints of the page, top first.
 * @returns The paints with the new one on top.
 */
export function addPaint(paints: Paint[]): Paint[] {
  return [NEW_PAINT, ...paints]
}

/**
 * Turns the paints of an area into one CSS background with a layer per
 * paint, the first on top like the rows of its list. A solid paint becomes
 * an even gradient, since only the bottom layer may be a plain color.
 * @param paints Paints of the page or a material, top first.
 * @returns A CSS background, or none without paints.
 */
export function getPaintsCss(paints: Paint[]): string {
  if (paints.length === 0) {
    return 'none'
  }
  return paints
    .map((paint) => {
      const css = getPaintCss(paint)
      return paint.kind === 'solid' ? `linear-gradient(${css}, ${css})` : css
    })
    .join(', ')
}

// ===== FORM ==================================================================
/** Edits a fill: the eye in the head, below it the paint. */
export const FILL_GROUP_FORM: GroupForm<Fill> = {
  controls: { paint: { kind: 'paint', label: 'Fill' } },
  eye: 'visible',
  rows: [['paint']],
}
