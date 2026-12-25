import { describe, expect, it } from 'vitest'

import { changePaintKind, createSolidPaint } from '@/shared/blocks/paint'
import { createPaintColor } from './createPaintColor'

import type { Color } from '@/shared/blocks/color'

const DATA_COLOR: Color = { hex: null, opacity: 1 }

describe('createPaintColor', () => {
  it('draws the data color in the color of the series', () => {
    expect(createPaintColor(createSolidPaint(DATA_COLOR), '#ff0000')).toBe(
      'rgba(255,0,0,1)',
    )
  })

  it('fades the series color along the stops', () => {
    const fade = changePaintKind(createSolidPaint(DATA_COLOR), 'linear')
    const gradient = createPaintColor(fade, '#ff0000')
    expect(typeof gradient === 'object' && gradient.colorStops).toEqual([
      { color: 'rgba(255,0,0,1)', offset: 0 },
      { color: 'rgba(255,0,0,0)', offset: 1 },
    ])
  })

  it('folds the opacity of the paint into its colors', () => {
    const paint = createSolidPaint({ hex: '#00FF00', opacity: 0.5 })
    expect(createPaintColor(paint)).toBe('rgba(0,255,0,0.5)')
  })

  it('leaves the data color empty without a series color', () => {
    expect(createPaintColor(createSolidPaint(DATA_COLOR))).toBeUndefined()
  })

  it('draws an own color without a series color', () => {
    expect(
      createPaintColor(createSolidPaint({ hex: '#00FF00', opacity: 1 })),
    ).toBe('rgba(0,255,0,1)')
  })
})
