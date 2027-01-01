import { expect, test, vi } from 'vitest'

import { createParts } from './createParts'

const BORDER = { paint: { hex: null, opacity: 1 }, width: 1 }
const RESOLVED_BORDER = { paint: { hex: '#94A3B8', opacity: 1 }, width: 1 }

test('hands out the stored value of a key and the one that applies', () => {
  const part = createParts({
    resolved: RESOLVED_BORDER,
    value: BORDER,
    onChange: vi.fn(),
  })
  const color = createParts(part('paint'))('hex')
  expect(color).toMatchObject({ resolved: '#94A3B8', value: null })
})

test('hands on the whole block with the changed key', () => {
  const onChange = vi.fn()
  const whole = { resolved: RESOLVED_BORDER, value: BORDER, onChange }
  const paint = createParts(createParts(whole)('paint'))
  paint('opacity').onChange(0.5)
  expect(onChange).toHaveBeenCalledWith({
    paint: { hex: null, opacity: 0.5 },
    width: 1,
  })
})

test('stores the whole block of the style with the first change', () => {
  const onChange = vi.fn()
  const whole = { resolved: RESOLVED_BORDER, value: null, onChange }
  createParts(whole)('width').onChange(3)
  expect(onChange).toHaveBeenCalledWith({ ...RESOLVED_BORDER, width: 3 })
})
