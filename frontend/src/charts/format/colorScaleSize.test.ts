import { describe, expect, it } from 'vitest'

import { toLayoutSize, toSideSize } from './colorScaleSize'

describe('toLayoutSize', () => {
  it('shows the length as W at the top or bottom', () => {
    expect(toLayoutSize({ across: 12, along: 200 }, 'bottom')).toEqual({
      height: 12,
      width: 200,
    })
  })

  it('shows the length as H at the left or right', () => {
    expect(toLayoutSize({ across: 12, along: 200 }, 'right')).toEqual({
      height: 200,
      width: 12,
    })
  })
})

describe('toSideSize', () => {
  it('reads W as the length at the top or bottom', () => {
    expect(toSideSize({ width: 240 }, 'top')).toEqual({
      across: undefined,
      along: 240,
    })
  })

  it('reads W as the thickness at the left or right', () => {
    expect(toSideSize({ width: 16 }, 'left')).toEqual({
      across: 16,
      along: undefined,
    })
  })

  it('turns W | H back into the same size', () => {
    const size = { across: 12, along: 200 }
    expect(toSideSize(toLayoutSize(size, 'left'), 'left')).toEqual(size)
  })
})
