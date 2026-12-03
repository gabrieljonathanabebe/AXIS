import { describe, expect, it } from 'vitest'

import { applyLegendClickChoice, getLegendClickChoice } from './legendClick'

describe('getLegendClickChoice', () => {
  it('reads off while the click is off', () => {
    expect(
      getLegendClickChoice({ enabled: false, selectionMode: 'single' }),
    ).toBe('off')
  })

  it('reads the selection mode while the click is on', () => {
    expect(
      getLegendClickChoice({ enabled: true, selectionMode: 'single' }),
    ).toBe('single')
  })
})

describe('applyLegendClickChoice', () => {
  it('keeps the selection mode when turned off', () => {
    expect(
      applyLegendClickChoice({ enabled: true, selectionMode: 'single' }, 'off'),
    ).toEqual({ enabled: false, selectionMode: 'single' })
  })

  it('turns the click on with the chosen mode', () => {
    expect(
      applyLegendClickChoice(
        { enabled: false, selectionMode: 'single' },
        'multiple',
      ),
    ).toEqual({ enabled: true, selectionMode: 'multiple' })
  })
})
