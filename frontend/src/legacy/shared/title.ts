import type { TextStyle } from './textStyle'

// ===== TYPES =================================================================
/**
 * Title of an element, the one source of every title: its own text, how it
 * looks and whether it shows. An axis keeps a text style without
 * alignment, since ECharts places its title.
 */
export type Title = {
  /** Own text, or null for the default title, e.g. the name of a field. */
  text: string | null
  textStyle: TextStyle
  visible: boolean
}

// ===== FUNCTIONS =============================================================
/**
 * Own text of a title from what was typed; a blank text gives the
 * default title back, e.g. "" → null.
 * @param typed Text of the title field.
 * @returns The text, or null for the default title.
 */
export function toTitleText(typed: string): string | null {
  return typed.trim() === '' ? null : typed
}
