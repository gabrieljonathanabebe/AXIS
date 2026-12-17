import { describe, expect, it } from 'vitest'

import {
  changePaintKind,
  createColorStops,
  createLinearPaint,
  createSolidPaint,
  getAddedStopPosition,
  getGradientStopAt,
  getPaintCss,
  hasDataColor,
  placeGradientStop,
} from './paint'

import type { Color } from './color'

const BLUE: Color = { hex: '#0000FF', opacity: 1 }
const RED: Color = { hex: '#FF0000', opacity: 1 }
const DATA_COLOR: Color = { hex: null, opacity: 1 }

describe('changePaintKind', () => {
  it('starts a gradient from an own color opaque to itself', () => {
    const paint = createSolidPaint({ ...RED, opacity: 0.5 })
    expect(changePaintKind(paint, 'linear')).toEqual({
      angle: -90,
      kind: 'linear',
      opacity: 0.5,
      stops: [
        { color: RED, position: 0 },
        { color: RED, position: 1 },
      ],
    })
  })

  it('starts a gradient from the data color as a fade', () => {
    const paint = changePaintKind(createSolidPaint(DATA_COLOR), 'linear')
    expect(paint.kind === 'linear' && paint.stops).toEqual([
      { color: DATA_COLOR, position: 0 },
      { color: { hex: null, opacity: 0 }, position: 1 },
    ])
  })

  it('keeps the stops between linear and radial', () => {
    const paint = createLinearPaint([
      { color: RED, position: 0.2 },
      { color: BLUE, position: 0.8 },
    ])
    const radial = changePaintKind(paint, 'radial')
    expect(radial.kind === 'radial' && radial.stops).toEqual(paint.stops)
  })

  it('keeps the first color and the opacity when going back to solid', () => {
    const paint = createSolidPaint({ ...RED, opacity: 0.5 })
    const radial = changePaintKind(paint, 'radial')
    expect(changePaintKind(radial, 'solid')).toEqual(paint)
  })
})

describe('hasDataColor', () => {
  it('finds the data color in a solid paint or a stop', () => {
    const paint = createSolidPaint(DATA_COLOR)
    expect(hasDataColor(paint)).toBe(true)
    expect(hasDataColor(changePaintKind(paint, 'linear'))).toBe(true)
  })

  it('is false for own colors only', () => {
    expect(hasDataColor(createSolidPaint(RED))).toBe(false)
  })
})

describe('getPaintCss', () => {
  it('lays the opacity of the paint over each stop', () => {
    const paint = createLinearPaint(
      createColorStops('#FF0000', [
        { opacity: 1, position: 0 },
        { opacity: 0.5, position: 1 },
      ]),
    )
    expect(getPaintCss({ ...paint, opacity: 0.5 })).toBe(
      'linear-gradient(90deg, ' +
        'color-mix(in srgb, #FF0000 50%, transparent) 0%, ' +
        'color-mix(in srgb, #FF0000 25%, transparent) 100%)',
    )
  })

  it('shows the given color in place of the data color', () => {
    expect(getPaintCss(createSolidPaint(DATA_COLOR), 'teal')).toBe('teal')
  })
})

describe('getGradientStopAt', () => {
  it('mixes color and opacity of the stops around it', () => {
    const stops = [
      { color: { ...BLUE, opacity: 0 }, position: 1 },
      { color: RED, position: 0 },
    ]
    expect(getGradientStopAt(stops, 0.5)).toEqual({
      color: { hex: '#800080', opacity: 0.5 },
      position: 0.5,
    })
  })

  it('takes the nearer stop next to the data color', () => {
    const stops = [
      { color: RED, position: 0 },
      { color: DATA_COLOR, position: 1 },
    ]
    expect(getGradientStopAt(stops, 0.75).color).toEqual(DATA_COLOR)
  })
})

describe('getAddedStopPosition', () => {
  const stops = [0, 0.5, 0.8].map((position) => ({ color: RED, position }))

  it('adds halfway to the next stop', () => {
    expect(getAddedStopPosition(stops, 1)).toBe(0.65)
  })

  it('adds halfway to the stop before after the last one', () => {
    expect(getAddedStopPosition(stops, 2)).toBe(0.65)
  })
})

describe('placeGradientStop', () => {
  it('finds a stop dragged past its neighbor', () => {
    const moved = { color: RED, position: 0.9 }
    const placed = placeGradientStop(
      [moved, { color: RED, position: 0.5 }],
      moved,
    )
    expect(placed.index).toBe(1)
    expect(placed.stops.map((stop) => stop.position)).toEqual([0.5, 0.9])
  })
})
