import { createLucideIcon } from 'lucide-react'

import type { LucideIcon } from 'lucide-react'

// ===== FUNCTIONS =============================================================
/**
 * Draws an icon of one path in the look of Lucide, e.g. a letter or the
 * dashes of a line style.
 * @param name Name of the icon, also its CSS class.
 * @param path The strokes, as an SVG path on the 24 grid of Lucide.
 * @param strokeWidth Width of the strokes; 2 is that of Lucide.
 * @returns The icon.
 */
export function createPathIcon(
  name: string,
  path: string,
  strokeWidth = 2,
): LucideIcon {
  return createLucideIcon(name, [
    ['path', { d: path, key: name, strokeWidth: `${strokeWidth}` }],
  ])
}

// ===== LETTERS ===============================================================
/**
 * Letter X, e.g. the horizontal place of a position. Like every letter
 * here taller than wide, from cap height (y 5) to baseline (y 19), so it
 * never reads as the × of a close button.
 */
export const LetterX = createPathIcon('letter-x', 'M7 5l10 14M17 5 7 19')

/** Letter Y, e.g. the vertical place of a position. */
export const LetterY = createPathIcon('letter-y', 'M7 5l5 7 5-7M12 12v7')

/** Letter W, the width of a size; wider than the others, like the letter. */
export const LetterW = createPathIcon('letter-w', 'M5 5l3 14 4-10 4 10 3-14')

/** Letter H, the height of a size. */
export const LetterH = createPathIcon('letter-h', 'M7 5v14M17 5v14M7 12h10')
