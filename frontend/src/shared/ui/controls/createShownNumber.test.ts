import { expect, test, vi } from 'vitest'

import { createShownNumber } from './createShownNumber'

const FORM = { label: 'Opacity', unit: 'fraction' as const }

test('shows a number in its unit, on Auto the one that applies', () => {
  const props = { form: FORM, onChange: vi.fn(), resolved: 0.4 }
  const auto = createShownNumber({ ...props, value: null })
  expect(auto).toMatchObject({
    bounds: { max: 100, min: 0, step: 1 },
    suffix: '%',
    value: 40,
  })
  expect(createShownNumber({ ...props, value: 0.7 }).value).toBe(70)
})

test('stores only a real change, so Auto stays Auto', () => {
  const onChange = vi.fn()
  const shown = createShownNumber({
    form: FORM,
    onChange,
    resolved: 0.4,
    value: null,
  })
  shown.onValueChange(40)
  expect(onChange).not.toHaveBeenCalled()
  shown.onValueChange(50)
  expect(onChange).toHaveBeenCalledWith(0.5)
})
