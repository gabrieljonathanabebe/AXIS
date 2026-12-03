import { describe, expect, it } from 'vitest'

import { isZoomWayOn, toggleZoomWay } from './zoomWays'

describe('isZoomWayOn', () => {
  it('reads a way as off while the whole zoom is off', () => {
    const zoom = { enabled: false, inside: true, slider: false }
    expect(isZoomWayOn(zoom, 'inside')).toBe(false)
  })
})

describe('toggleZoomWay', () => {
  it('turns the zoom on with the first way', () => {
    const zoom = { enabled: false, inside: true, slider: false }
    expect(toggleZoomWay(zoom, 'slider')).toEqual({
      enabled: true,
      inside: false,
      slider: true,
    })
  })

  it('keeps the other way when one is added', () => {
    const zoom = { enabled: true, inside: true, slider: false }
    expect(toggleZoomWay(zoom, 'slider')).toEqual({
      enabled: true,
      inside: true,
      slider: true,
    })
  })

  it('turns the zoom off with the last way', () => {
    const zoom = { enabled: true, inside: true, slider: false }
    expect(toggleZoomWay(zoom, 'inside')).toEqual({
      enabled: false,
      inside: false,
      slider: false,
    })
  })
})
