import { describe, expect, it } from 'vitest'

import {
  FONT_FACE_OPTIONS,
  fromFontFaceKey,
  toFontFaceKey,
} from './fontFaceOptions'

describe('FONT_FACE_OPTIONS', () => {
  it('offers each weight upright and italic, from light to bold', () => {
    expect(FONT_FACE_OPTIONS.map((option) => option.label)).toEqual([
      'Light',
      'Light Italic',
      'Medium',
      'Medium Italic',
      'Bold',
      'Bold Italic',
    ])
  })
})

describe('toFontFaceKey', () => {
  it('joins weight and slant', () => {
    expect(toFontFaceKey({ fontStyle: 'italic', fontWeight: 'bold' })).toBe(
      'bold-italic',
    )
  })
})

describe('fromFontFaceKey', () => {
  it('splits a key into weight and slant', () => {
    expect(fromFontFaceKey('light-normal')).toEqual({
      fontStyle: 'normal',
      fontWeight: 'light',
    })
  })

  it('reads back the face of every option', () => {
    for (const { value } of FONT_FACE_OPTIONS) {
      expect(toFontFaceKey(fromFontFaceKey(value))).toBe(value)
    }
  })
})
