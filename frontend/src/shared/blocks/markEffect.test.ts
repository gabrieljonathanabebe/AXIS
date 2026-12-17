import { expect, test } from 'vitest'

import { createMarkEffect } from './markEffect'
import { DEFAULT_SHADOW } from './shadow'

test('keeps the eye and the blur when the kind changes', () => {
  const glow = { blur: 30, kind: 'glow', visible: false } as const
  const shadow = createMarkEffect('shadow', glow)
  expect(shadow).toEqual({
    ...DEFAULT_SHADOW,
    blur: 30,
    kind: 'shadow',
    visible: false,
  })
  expect(createMarkEffect('glow', shadow)).toEqual(glow)
})
