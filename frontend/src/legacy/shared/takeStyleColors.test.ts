import { describe, expect, it } from 'vitest'

import { createColorValue, SERIES_COLOR } from '@/legacy/shared/colorValue'
import { createSolidPaint } from '@/legacy/shared/paint'
import { takeStyleColors } from './takeStyleColors'

describe('takeStyleColors', () => {
  const red = createColorValue('#FF0000')
  const teal = createColorValue('#199E8A')
  const orange = createColorValue('#E07A3F')

  it('takes the data color and palette of the style', () => {
    const current = {
      color: red,
      palette: { colors: [red], kind: 'palette' },
    }
    const defaults = {
      color: teal,
      palette: { colors: [teal, orange], kind: 'palette' },
    }
    expect(takeStyleColors(current, defaults)).toEqual(defaults)
  })

  it('keeps a fill in the data color', () => {
    const fill = { opacity: 0.8, paint: createSolidPaint(SERIES_COLOR) }
    expect(takeStyleColors(fill, { ...fill, opacity: 1 })).toEqual(fill)
  })

  it('keeps stops, which are no palette', () => {
    const stops = [{ color: red, opacity: 1, position: 0 }]
    const styleStops = [{ color: teal, opacity: 1, position: 0 }]
    expect(takeStyleColors({ stops }, { stops: styleStops })).toEqual({
      stops,
    })
  })
})
