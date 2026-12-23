import { describe, expect, it } from 'vitest'

import { getLimitKey, getLimitOptions, getSortKey, SORT_OPTIONS } from './order'

describe('order', () => {
  it('gives each sort option its own key', () => {
    const keys = SORT_OPTIONS.map(({ value }) => getSortKey(value))
    expect(new Set(keys).size).toBe(SORT_OPTIONS.length)
  })

  it('keys a limit by where it starts and its count', () => {
    expect(getLimitKey({ from: 'bottom', count: 10 })).toBe('bottom-10')
  })

  it('keys no limit as all', () => {
    expect(getLimitKey(null)).toBe('all')
  })

  it('adds a count outside the presets as its own option', () => {
    const labels = getLimitOptions({ from: 'top', count: 7 }).map((option) => {
      return option.label
    })
    expect(labels).toEqual([
      'All',
      'Top 5',
      'Top 10',
      'Bottom 5',
      'Bottom 10',
      'Top 7',
    ])
  })
})
