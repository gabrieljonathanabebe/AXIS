import { ALIGNMENT_OPTIONS } from './alignment'
import { TEXT_STYLE_GROUP_FORM } from './textStyle'

import type { GroupForm } from '@/shared/ui/form/Group'
import type { Alignment } from './alignment'
import type { TextStyle } from './textStyle'

// ===== TYPES =================================================================
/**
 * Title of an element, e.g. of a visual or an axis. `text` null is the
 * default title, e.g. the name of the field; `wrap` breaks a long text
 * into lines instead of cutting it off.
 */
export type Title = {
  alignment: Alignment
  text: string | null
  textStyle: TextStyle
  visible: boolean
  wrap: boolean
}

// ===== CONSTANTS =============================================================
/** Title of every new visual; its color comes from the style. */
export const DEFAULT_TITLE: Title = {
  alignment: 'start',
  text: null,
  textStyle: {
    color: { hex: null, opacity: 1 },
    fontFace: 'medium',
    fontSize: 14,
  },
  visible: true,
  wrap: false,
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

// ===== FORM ==================================================================
/** Edits a title: its text, how the lines stand, then how they look. */
export const TITLE_GROUP_FORM: GroupForm<Title> = {
  controls: {
    alignment: {
      kind: 'segmented',
      label: 'Alignment',
      options: ALIGNMENT_OPTIONS,
    },
    text: { kind: 'text', label: 'Text' },
    textStyle: { form: TEXT_STYLE_GROUP_FORM, kind: 'group' },
    wrap: { kind: 'toggle', label: 'Wrap' },
  },
  eye: 'visible',
  rows: [['text'], ['alignment', 'wrap'], ['textStyle']],
}
