import { describe, expect, it } from 'vitest'

import { getVisualMapColors } from './createContinuousColorVisualMap'

import type { Color } from '@/shared/blocks/color'

const RED: Color = { hex: '#FF0000', opacity: 1 }
const BLUE: Color = { hex: '#0000FF', opacity: 1 }

describe('getVisualMapColors', () => {
  it('passes evenly spaced stops as they are', () => {
    expect(
      getVisualMapColors([
        { color: BLUE, position: 1 },
        { color: RED, position: 0 },
      ]),
    ).toEqual(['rgba(255,0,0,1)', 'rgba(0,0,255,1)'])
  })

  it('samples uneven stops once per percent', () => {
    const colors = getVisualMapColors([
      { color: RED, position: 0 },
      { color: RED, position: 0.8 },
      { color: BLUE, position: 1 },
    ])
    expect(colors).toHaveLength(101)
    expect(colors[80]).toBe('rgba(255,0,0,1)')
    expect(colors[90]).toBe('rgba(128,0,128,1)')
    expect(colors[100]).toBe('rgba(0,0,255,1)')
  })
})
