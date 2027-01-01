import { ALargeSmall } from 'lucide-react'

import { fillColor, getColorCss } from './color'

import type { CSSProperties } from 'react'
import type { GroupForm } from '@/shared/ui/form/Group'
import type { Color } from './color'

// ===== TYPES =================================================================
/** Weight and slant of a text as one value, as in Figma. */
export type FontFace =
  | 'regular'
  | 'italic'
  | 'medium'
  | 'medium-italic'
  | 'semibold'
  | 'semibold-italic'
  | 'bold'
  | 'bold-italic'

/** How a text looks; where its lines stand belongs to the title. */
export type TextStyle = { color: Color; fontFace: FontFace; fontSize: number }

/** What one font face means to CSS and ECharts, and its name. */
type FontFaceSpec = {
  fontStyle: 'italic' | 'normal'
  fontWeight: number
  label: string
}

// ===== CONSTANTS =============================================================
/** Every font face from light to heavy, in the order the select offers. */
export const FONT_FACES: Record<FontFace, FontFaceSpec> = {
  regular: { fontStyle: 'normal', fontWeight: 400, label: 'Regular' },
  italic: { fontStyle: 'italic', fontWeight: 400, label: 'Italic' },
  medium: { fontStyle: 'normal', fontWeight: 500, label: 'Medium' },
  'medium-italic': {
    fontStyle: 'italic',
    fontWeight: 500,
    label: 'Medium Italic',
  },
  semibold: { fontStyle: 'normal', fontWeight: 600, label: 'Semibold' },
  'semibold-italic': {
    fontStyle: 'italic',
    fontWeight: 600,
    label: 'Semibold Italic',
  },
  bold: { fontStyle: 'normal', fontWeight: 700, label: 'Bold' },
  'bold-italic': { fontStyle: 'italic', fontWeight: 700, label: 'Bold Italic' },
}

// ===== FUNCTIONS =============================================================
/**
 * Turns a font face into CSS, e.g. `bold-italic` → 700, italic.
 * @param fontFace Font face of a text or of one option.
 * @returns Slant and numeric weight as inline style.
 */
export function getTextFaceCss(fontFace: FontFace): CSSProperties {
  const { fontStyle, fontWeight } = FONT_FACES[fontFace]
  return { fontStyle, fontWeight }
}

/**
 * Turns a text style into CSS for texts rendered as HTML.
 * @param textStyle Text style, e.g. of a title.
 * @returns Color, size, slant and weight as inline style.
 */
export function getTextStyleCss(textStyle: TextStyle): CSSProperties {
  return {
    color: getColorCss(textStyle.color),
    fontSize: textStyle.fontSize,
    ...getTextFaceCss(textStyle.fontFace),
  }
}

/**
 * Gives a text the color of its place, e.g. a legend entry.
 * @param textStyle Text as stored.
 * @param hex Color of the place.
 * @returns The text with its color.
 */
export function fillTextStyle(textStyle: TextStyle, hex: string): TextStyle {
  return { ...textStyle, color: fillColor(textStyle.color, hex) }
}

// ===== FORM ==================================================================
/** Edits a text style; a place may set other sizes, e.g. a card value. */
export const TEXT_STYLE_GROUP_FORM: GroupForm<TextStyle> = {
  controls: {
    color: { kind: 'color', label: 'Color' },
    fontFace: {
      kind: 'select',
      label: 'Font',
      options: (Object.keys(FONT_FACES) as FontFace[]).map((value) => ({
        label: FONT_FACES[value].label,
        labelStyle: getTextFaceCss(value),
        value,
      })),
    },
    fontSize: {
      icon: ALargeSmall,
      kind: 'number',
      label: 'Size',
      max: 28,
      min: 9,
      unit: 'px',
    },
  },
  rows: [['fontFace', 'fontSize'], ['color']],
}
