import { WrapText } from 'lucide-react'

import { ALIGNMENT_OPTIONS } from './alignment'
import {
  fillTextStyle,
  getTextStyleCss,
  TEXT_STYLE_GROUP_FORM,
} from './textStyle'

import type { CSSProperties } from 'react'
import type { GroupForm } from '@/shared/ui/form/Group'
import type { Alignment } from './alignment'
import type { TextStyle } from './textStyle'

// ===== TYPES =================================================================
/**
 * Title of a visual, an axis or a color scale. `text` null is the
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
    fontSize: 13,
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

/**
 * Turns a title into CSS for HTML, the same for every title: its text
 * style and alignment; without wrap one line cut off with "…", with wrap
 * broken into lines, inside long words too.
 * @param title Title, e.g. of an axis.
 * @returns Text style, alignment and wrapping as inline style.
 */
export function getTitleCss(title: Title): CSSProperties {
  return {
    ...getTextStyleCss(title.textStyle),
    textAlign: title.alignment,
    ...(title.wrap
      ? { overflowWrap: 'anywhere', whiteSpace: 'normal' }
      : { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }),
  }
}

/**
 * Gives a title what its place knows, e.g. an axis: the default text and
 * the color. An own text and color win. A caption is filled the same way.
 * @param title Title as stored.
 * @param defaultText Text while it has none, e.g. the name of the field.
 * @param hex Color of the place.
 * @returns The title to draw.
 */
export function fillTitle<TTitle extends Pick<Title, 'text' | 'textStyle'>>(
  title: TTitle,
  defaultText: string,
  hex: string,
): TTitle {
  return {
    ...title,
    text: title.text ?? defaultText,
    textStyle: fillTextStyle(title.textStyle, hex),
  }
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
    text: { kind: 'text', label: 'Text', toValue: toTitleText },
    textStyle: { form: TEXT_STYLE_GROUP_FORM, kind: 'group' },
    wrap: { icon: WrapText, kind: 'toggle', label: 'Wrap' },
  },
  eye: 'visible',
  rows: [['text'], ['alignment', 'wrap'], ['textStyle']],
}
