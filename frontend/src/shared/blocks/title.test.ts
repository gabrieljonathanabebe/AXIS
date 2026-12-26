import { expect, test } from 'vitest'

import { DEFAULT_TITLE, getTitleCss } from './title'

test('cuts a title off in one line without wrap', () => {
  expect(getTitleCss({ ...DEFAULT_TITLE, alignment: 'end' })).toMatchObject({
    fontSize: 14,
    overflow: 'hidden',
    textAlign: 'end',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  })
})

test('breaks a title into lines with wrap, inside long words too', () => {
  const css = getTitleCss({ ...DEFAULT_TITLE, wrap: true })
  expect(css).toMatchObject({ overflowWrap: 'anywhere', whiteSpace: 'normal' })
  expect(css).not.toHaveProperty('textOverflow')
})
