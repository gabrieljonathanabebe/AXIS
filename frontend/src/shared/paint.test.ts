import { describe, expect, it } from 'vitest'

import { createColorValue, SERIES_COLOR } from './colorValue'
import {
  changePaintType,
  createSolidPaint,
  getAddedStopPosition,
  getGradientStopAt,
  hasSeriesColor,
  placeGradientStop,
} from './paint'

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

describe('getGradientStopAt', () => {
  const RED = createColorValue('#FF0000')
  const BLUE = createColorValue('#0000FF')

  it('mixes color and opacity of the stops around it', () => {
    expect(
      getGradientStopAt(
        [
          { color: BLUE, opacity: 0, position: 1 },
          { color: RED, opacity: 1, position: 0 },
        ],
        0.5,
      ),
    ).toEqual({
      color: createColorValue('#800080'),
      opacity: 0.5,
      position: 0.5,
    })
  })

  it('takes the nearer stop next to the data color', () => {
    const stop = getGradientStopAt(
      [
        { color: RED, opacity: 1, position: 0 },
        { color: SERIES_COLOR, opacity: 1, position: 1 },
      ],
      0.75,
    )
    expect(stop.color).toEqual(SERIES_COLOR)
  })
})

describe('getAddedStopPosition', () => {
  const stops = [0, 0.5, 0.8].map((position) => ({
    color: SERIES_COLOR,
    opacity: 1,
    position,
  }))

  it('adds halfway to the next stop', () => {
    expect(getAddedStopPosition(stops, 1)).toBe(0.65)
  })

  it('adds halfway to the stop before after the last one', () => {
    expect(getAddedStopPosition(stops, 2)).toBe(0.65)
  })
})

describe('placeGradientStop', () => {
  it('finds a stop dragged past its neighbor', () => {
    const moved = { color: SERIES_COLOR, opacity: 1, position: 0.9 }
    const placed = placeGradientStop(
      [moved, { color: SERIES_COLOR, opacity: 1, position: 0.5 }],
      moved,
    )
    expect(placed.index).toBe(1)
    expect(placed.stops.map((stop) => stop.position)).toEqual([0.5, 0.9])
  })
})
