import type { OptionItem } from '@/shared/ui/primitives/optionItem'

// ===== CONSTANTS =============================================================
/**
 * Palettes the select offers: that of the style, which stays null so it
 * follows a change of style, then fixed ones, whose colors are the value.
 */
export const PALETTE_OPTIONS: OptionItem<string[] | null>[] = [
  { label: 'Style', value: null },
  {
    label: 'Vivid',
    value: ['#2563EB', '#DC2626', '#16A34A', '#D97706', '#7C3AED'],
  },
  {
    label: 'Pastel',
    value: ['#7DD3FC', '#C4B5FD', '#86EFAC', '#FDA4AF', '#FDE68A'],
  },
  {
    label: 'Contrast',
    value: ['#00BCD4', '#E91E63', '#CDDC39', '#FF9800', '#3F51B5'],
  },
]

// ===== FUNCTIONS =============================================================
/**
 * Keys a palette, so the select finds the active one in a loaded copy;
 * colors that match no option show as none of them.
 * @param palette Colors of a chart, or null for those of the style.
 * @returns E.g. "#2563EB,#DC2626", or "style".
 */
export function getPaletteKey(palette: string[] | null): string {
  return palette?.join() ?? 'style'
}
