import { describe, expect, it, vi } from 'vitest'

import { getVisibility } from './getVisibility'

describe('getVisibility', () => {
  it('shows the visibility of the part', () => {
    const value = { visible: false }
    expect(getVisibility({ value, onChange: () => {} }).visible).toBe(false)
  })

  it('saves the part with the other visibility and keeps its values', () => {
    const onChange = vi.fn()
    const value = { text: 'Revenue', visible: true }
    getVisibility({ value, onChange }).onChange(false)
    expect(onChange).toHaveBeenCalledWith({ text: 'Revenue', visible: false })
  })
})
