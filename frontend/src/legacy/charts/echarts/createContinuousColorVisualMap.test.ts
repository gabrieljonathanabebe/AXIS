import { describe, expect, it } from 'vitest'

import { createColorValue } from '@/legacy/shared/colorValue'
import { getVisualMapColors } from './createContinuousColorVisualMap'

const RED = createColorValue('#FF0000')
const BLUE = createColorValue('#0000FF')

describe('getVisualMapColors', () => {
  it('passes evenly spaced stops as they are', () => {
    expect(
      getVisualMapColors([
        { color: BLUE, opacity: 1, position: 1 },
        { color: RED, opacity: 1, position: 0 },
      ]),
    ).toEqual(['rgba(255,0,0,1)', 'rgba(0,0,255,1)'])
  })

  it('samples uneven stops once per percent', () => {
    const colors = getVisualMapColors([
      { color: RED, opacity: 1, position: 0 },
      { color: RED, opacity: 1, position: 0.8 },
      { color: BLUE, opacity: 1, position: 1 },
    ])
    expect(colors).toHaveLength(101)
    expect(colors[80]).toBe('rgba(255,0,0,1)')
    expect(colors[90]).toBe('rgba(128,0,128,1)')
    expect(colors[100]).toBe('rgba(0,0,255,1)')
  })
})
