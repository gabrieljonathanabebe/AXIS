import { describe, expect, it } from 'vitest'

import { createColorValue, SERIES_COLOR } from '@/legacy/shared/colorValue'
import { changePaintType, createSolidPaint } from '@/legacy/shared/paint'
import { createPaintColor } from './createPaintColor'

describe('createPaintColor', () => {
  it('draws the data color in the color of the series', () => {
    expect(createPaintColor(createSolidPaint(SERIES_COLOR), 1, '#ff0000')).toBe(
      'rgba(255,0,0,1)',
    )
  })

  it('fades the series color along the stops', () => {
    const fade = changePaintType(createSolidPaint(SERIES_COLOR), 'linear')
    const gradient = createPaintColor(fade, 1, '#ff0000')
    expect(typeof gradient === 'object' && gradient.colorStops).toEqual([
      { color: 'rgba(255,0,0,1)', offset: 0 },
      { color: 'rgba(255,0,0,0)', offset: 1 },
    ])
  })

  it('leaves the data color empty without a series color', () => {
    expect(createPaintColor(createSolidPaint(SERIES_COLOR))).toBeUndefined()
  })

  it('draws an own color without a series color', () => {
    expect(
      createPaintColor(createSolidPaint(createColorValue('#00FF00'))),
    ).toBe('rgba(0,255,0,1)')
  })
})
