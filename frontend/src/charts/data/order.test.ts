import { describe, expect, it } from 'vitest'

import {
  getLimitOptions,
  SORT_OPTIONS,
  toLimitChoice,
  toSortChoice,
} from './order'

describe('order', () => {
  it('gives each sort option its own key', () => {
    const keys = SORT_OPTIONS.map(({ value }) => toSortChoice(value))
    expect(new Set(keys).size).toBe(SORT_OPTIONS.length)
  })

  it('keys a limit by where it starts and its count', () => {
    expect(toLimitChoice({ from: 'bottom', count: 10 })).toBe('bottom-10')
  })

  it('keys no limit as all', () => {
    expect(toLimitChoice(null)).toBe('all')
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
