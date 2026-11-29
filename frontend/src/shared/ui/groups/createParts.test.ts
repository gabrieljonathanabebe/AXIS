import { describe, expect, it, vi } from 'vitest'

import { createParts } from './createParts'

describe('createParts', () => {
  const legend = {
    position: { alignment: 'center', side: 'top' },
    surface: { borderRadius: 4, effects: [] },
  }

  it('hands out the label and the value of a key', () => {
    const part = createParts({
      label: 'Legend',
      value: legend,
      onChange: vi.fn(),
    })
    expect(part('position')).toMatchObject({
      label: 'Legend',
      value: legend.position,
    })
  })

  it('saves the whole value with the changed part', () => {
    const onChange = vi.fn()
    const part = createParts({ label: 'Legend', value: legend, onChange })
    part('position').onChange({ alignment: 'start', side: 'bottom' })
    expect(onChange).toHaveBeenCalledWith({
      ...legend,
      position: { alignment: 'start', side: 'bottom' },
    })
  })

  it('splits a part again and keeps the other values', () => {
    const onChange = vi.fn()
    const part = createParts({ label: 'Legend', value: legend, onChange })
    const surface = createParts(part('surface'))
    surface('borderRadius').onChange(8)
    expect(onChange).toHaveBeenCalledWith({
      ...legend,
      surface: { ...legend.surface, borderRadius: 8 },
    })
  })
})
