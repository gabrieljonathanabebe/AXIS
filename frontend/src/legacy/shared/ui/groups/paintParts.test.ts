import { describe, expect, it, vi } from 'vitest'

import { createColorValue, SERIES_COLOR } from '@/legacy/shared/colorValue'
import { createSolidPaint } from '@/legacy/shared/paint'
import { toFillPart, toSolidPaintPart } from './paintParts'

describe('toSolidPaintPart', () => {
  it('hands out a color as a solid paint and saves the color back', () => {
    const onChange = vi.fn()
    const red = createColorValue('#FF0000')
    const part = toSolidPaintPart({ label: 'Text', value: red, onChange })
    expect(part.value).toEqual(createSolidPaint(red))
    part.onChange(createSolidPaint(SERIES_COLOR))
    expect(onChange).toHaveBeenCalledWith(SERIES_COLOR)
  })
})

describe('toFillPart', () => {
  it('saves color and opacity of a fill back into the value', () => {
    const onChange = vi.fn()
    const shadow = {
      blur: 4,
      color: createColorValue('#000000'),
      opacity: 0.25,
    }
    const part = toFillPart({ label: 'Shadow', value: shadow, onChange })
    expect(part.value.opacity).toBe(0.25)
    const white = createColorValue('#FFFFFF')
    part.onChange({ opacity: 0.5, paint: createSolidPaint(white) })
    expect(onChange).toHaveBeenCalledWith({
      ...shadow,
      color: white,
      opacity: 0.5,
    })
  })
})
