import { expect, test } from 'vitest'

import { DEFAULT_GRAIN } from './material'
import { createSolidPaint } from './paint'
import { getSurfaceStyle } from './surface'
import { createSurfaceShadow } from './surfaceShadow'

import type { Material } from './material'
import type { Surface } from './surface'

const SURFACE: Surface = {
  border: null,
  material: {
    blur: 16,
    fill: { hex: '#FF0000', kind: 'solid', opacity: 1 },
    grain: { opacity: 0.04, size: 100 },
  },
  shadows: [createSurfaceShadow('drop'), createSurfaceShadow('inner')],
  shape: { borderRadius: 24 },
}

test('turns a surface into the variables of its layers', () => {
  expect(getSurfaceStyle(SURFACE)).toEqual({
    '--surface-backdrop-blur': '16px',
    '--surface-background': 'linear-gradient(#FF0000, #FF0000)',
    '--surface-grain-opacity': 0.04,
    '--surface-grain-size': '100px',
    '--surface-inner-shadow':
      'inset 0px 1px 0px color-mix(in srgb, #FFFFFF 8%, transparent)',
    '--surface-radius': '24px',
    '--surface-shadow':
      '0px 4px 12px color-mix(in srgb, #000000 25%, transparent)',
  })
})

test('draws nothing for what is still null', () => {
  const bare = getSurfaceStyle({ ...SURFACE, material: null, shadows: null })
  expect(bare['--surface-background']).toBe('none')
  expect(bare['--surface-shadow']).toBe('none')
})

test('draws a color without a hex value in the text color', () => {
  const material: Material = {
    blur: 0,
    fill: createSolidPaint({ hex: null, opacity: 1 }),
    grain: DEFAULT_GRAIN,
  }
  const style = getSurfaceStyle({ ...SURFACE, material })
  expect(style['--surface-background']).toContain('currentColor')
})
