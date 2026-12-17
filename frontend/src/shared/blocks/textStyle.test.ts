import { expect, test } from 'vitest'

import { FONT_FACES, getTextStyleCss } from './textStyle'

test('offers each weight upright and italic, from light to heavy', () => {
  expect(Object.values(FONT_FACES).map((face) => face.label)).toEqual([
    'Regular',
    'Italic',
    'Medium',
    'Medium Italic',
    'Semibold',
    'Semibold Italic',
    'Bold',
    'Bold Italic',
  ])
})

test('turns a text style into CSS', () => {
  expect(
    getTextStyleCss({
      color: { hex: '#FF0000', opacity: 1 },
      fontFace: 'bold-italic',
      fontSize: 14,
    }),
  ).toEqual({
    color: '#FF0000',
    fontSize: 14,
    fontStyle: 'italic',
    fontWeight: 700,
  })
})
