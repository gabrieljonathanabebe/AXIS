import { expect, test, vi } from 'vitest'

import {
  createMarkEffect,
  MARK_EFFECT_GROUP_FORM,
} from '@/shared/blocks/markEffect'
import { MATERIAL_GROUP_FORM } from '@/shared/blocks/material'
import { STROKE_GROUP_FORM } from '@/shared/blocks/stroke'
import { getShownRows } from './getShownRows'

import type { GroupSource } from './getShownRows'
import type { AnyGroupForm } from './Group'

// ===== EXAMPLES ==============================================================
/** A block inside a block, with a control only numbers show. */
const LABELS_GROUP_FORM: AnyGroupForm = {
  controls: {
    count: {
      kind: 'number',
      label: 'Count',
      enabled: (block) => (block as { rotation: number }).rotation === 0,
    },
    format: {
      kind: 'text',
      label: 'Format',
      when: (setup) => setup === 'number',
    },
    rotation: { kind: 'number', label: 'Rotation' },
    size: {
      form: {
        controls: {
          height: { kind: 'number', label: 'Height', min: 1 } as never,
          width: { kind: 'number', label: 'Width' },
        },
        rows: [{ keys: ['width', 'height'], label: 'Size' }],
      },
      kind: 'group',
    },
  },
  rows: [['rotation', 'count'], ['size'], ['format']],
}

const LABELS = {
  count: 5,
  format: '',
  rotation: 45,
  size: { height: 2, width: 3 },
}

/**
 * Lists the shown rows of a value that is not on Auto.
 * @param form Form of the block.
 * @param value Block to show.
 * @param more Context, bounds or handler of the test.
 */
function getRows(
  form: AnyGroupForm,
  value: object,
  more: Partial<GroupSource> & { onChange?: (value: unknown) => void } = {},
) {
  const { onChange = vi.fn(), ...source } = more
  return getShownRows({
    context: { setup: 'category' },
    form,
    part: { resolved: value, value, onChange },
    ...source,
  })
}

/** Keys of the controls, row by row. */
function getKeys(rows: ReturnType<typeof getShownRows>): string[][] {
  return rows.map(({ controls }) => controls.map(({ key }) => key))
}

// ===== TESTS =================================================================
test('shows an inner block by its rows and hides what the setup hides', () => {
  const rows = getRows(LABELS_GROUP_FORM, LABELS)
  expect(getKeys(rows)).toEqual([
    ['rotation', 'count'],
    ['width', 'height'],
  ])
  expect(rows[1].label).toBe('Size')
  const context = { setup: 'number' }
  expect(
    getKeys(getRows(LABELS_GROUP_FORM, LABELS, { context })),
  ).toContainEqual(['format'])
})

test('dims a control by another value of its block', () => {
  const [{ controls }] = getRows(LABELS_GROUP_FORM, LABELS)
  expect(controls.map(({ isEnabled }) => isEnabled)).toEqual([true, false])
})

test('only dims the size of a grain that does not show yet', () => {
  const form: AnyGroupForm = MATERIAL_GROUP_FORM
  const fill = { hex: null, kind: 'solid', opacity: 1 }
  const states = [0, 0.2].map((opacity) => {
    const value = { blur: 0, fill, grain: { opacity, size: 100 } }
    const [size] = getRows(form, value).at(-1)?.controls.slice(-1) ?? []
    return [size.key, size.isDimmed, size.isEnabled]
  })
  expect(states).toEqual([
    ['size', true, true],
    ['size', false, true],
  ])
})

test('takes the bounds of the place, also inside an inner block', () => {
  const limits = { rotation: { max: 90 }, size: { height: { max: 8 } } }
  const [labels, size] = getRows(LABELS_GROUP_FORM, LABELS, { limits })
  expect(labels.controls[0].form).toMatchObject({ max: 90 })
  expect(size.controls[1].form).toMatchObject({ max: 8, min: 1 })
})

test('changes a value of an inner block within the whole block', () => {
  const onChange = vi.fn()
  const [, size] = getRows(LABELS_GROUP_FORM, LABELS, { onChange })
  size.controls[0].part.onChange(9)
  expect(onChange).toHaveBeenCalledWith({
    ...LABELS,
    size: { height: 2, width: 9 },
  })
})

test('shows the switch of a block with variants, then the current one', () => {
  const onChange = vi.fn()
  const glow = createMarkEffect('glow')
  const rows = getRows(MARK_EFFECT_GROUP_FORM, glow, { onChange })
  expect(getKeys(rows)).toEqual([['kind'], ['blur']])
  rows[0].controls[0].part.onChange('shadow')
  expect(onChange).toHaveBeenCalledWith(createMarkEffect('shadow', glow))
})

test('leaves the eye to the head', () => {
  const border = { lineStyle: 'solid', paint: {}, visible: true, width: 1 }
  expect(getKeys(getRows(STROKE_GROUP_FORM, border))).toEqual([
    ['width', 'lineStyle'],
    ['paint'],
  ])
})
