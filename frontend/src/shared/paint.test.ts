import { describe, expect, it } from 'vitest'

import { createColorValue, SERIES_COLOR } from './colorValue'
import { changePaintType, createSolidPaint, hasSeriesColor } from './paint'

describe('changePaintType', () => {
  it('starts a gradient from an own color opaque to itself', () => {
    const paint = changePaintType(
      createSolidPaint(createColorValue('#FF0000')),
      'linear',
    )
    expect(
      paint.kind === 'gradient' && paint.stops.map((stop) => stop.opacity),
    ).toEqual([1, 1])
  })

  it('starts a gradient from the data color as a fade', () => {
    const paint = changePaintType(createSolidPaint(SERIES_COLOR), 'linear')
    expect(paint.kind === 'gradient' && paint.stops).toEqual([
      { color: SERIES_COLOR, opacity: 1, position: 0 },
      { color: SERIES_COLOR, opacity: 0, position: 1 },
    ])
  })

  it('keeps the first color when going back to solid', () => {
    const fade = changePaintType(createSolidPaint(SERIES_COLOR), 'radial')
    expect(changePaintType(fade, 'solid')).toEqual(
      createSolidPaint(SERIES_COLOR),
    )
  })
})

describe('hasSeriesColor', () => {
  it('finds the data color in a solid paint or a stop', () => {
    expect(hasSeriesColor(createSolidPaint(SERIES_COLOR))).toBe(true)
    expect(
      hasSeriesColor(changePaintType(createSolidPaint(SERIES_COLOR), 'linear')),
    ).toBe(true)
  })

  it('is false for own colors only', () => {
    expect(hasSeriesColor(createSolidPaint(createColorValue('#FF0000')))).toBe(
      false,
    )
  })
})
