import { expect, test } from 'vitest'

import { mergePatch } from './mergePatch'

const VALUE = {
  background: [{ hex: '#141518', opacity: 1 }],
  spacing: { gap: 8, padding: 16 },
  text: null as string | null,
}

test('gives back the value itself when the content stays the same', () => {
  expect(mergePatch(VALUE, structuredClone(VALUE))).toBe(VALUE)
  expect(mergePatch(VALUE, { spacing: { padding: 16, gap: 8 } })).toBe(VALUE)
  expect(mergePatch(VALUE, {})).toBe(VALUE)
  expect(mergePatch(VALUE)).toBe(VALUE)
})

test('replaces only the keys whose content changes', () => {
  const next = mergePatch(VALUE, {
    background: structuredClone(VALUE.background),
    spacing: { gap: 12, padding: 16 },
  })
  expect(next).toEqual({ ...VALUE, spacing: { gap: 12, padding: 16 } })
  expect(next.background).toBe(VALUE.background)
})

test('tells apart lists, null and keys without a value', () => {
  expect(mergePatch(VALUE, { background: [] }).background).toEqual([])
  expect(mergePatch(VALUE, { background: null }).background).toBeNull()
  expect(mergePatch({ list: [] }, { list: {} })).toStrictEqual({ list: {} })
  expect(mergePatch({}, { x: undefined })).toStrictEqual({ x: undefined })
  expect(
    mergePatch({ encoding: { x: undefined } }, { encoding: { y: undefined } }),
  ).toStrictEqual({ encoding: { y: undefined } })
})
