import { expect, test } from 'vitest'

import { LetterX, LetterY } from '@/shared/pathIcons'
import { getGroupFormIssues } from './formRules'

import type { Color } from '@/shared/blocks/color'
import type { Paint } from '@/shared/blocks/paint'
import type { ControlForm } from './Control'
import type { GroupForm } from './Group'

// The compiler is the judge here: `tsc -b` fails when a sound form is
// refused, or when a line marked `@ts-expect-error` has no error.

// ===== EXAMPLES ==============================================================
type Mark = { color: Color; paint: Paint; width: number; wrap: boolean }

type Scale = { mode: 'fixed'; size: number } | { max: number; mode: 'range' }

type Sort = { by: 'name' | 'value' }

const MARK_GROUP_FORM: GroupForm<Mark> = {
  controls: {
    color: { kind: 'color', label: 'Color' },
    paint: { kind: 'paint', label: 'Paint' },
    width: { kind: 'number', label: 'Width' },
    wrap: { kind: 'toggle', label: 'Wrap' },
  },
  rows: [['color'], ['paint'], ['width', 'wrap']],
}

const SCALE_GROUP_FORM: GroupForm<Scale> = {
  by: 'mode',
  createVariant: (mode) =>
    mode === 'fixed' ? { mode, size: 1 } : { max: 9, mode },
  switch: {
    kind: 'segmented',
    label: 'Mode',
    options: [
      { label: 'Fixed', value: 'fixed' },
      { label: 'Range', value: 'range' },
    ],
  },
  variants: {
    fixed: {
      controls: { size: { kind: 'number', label: 'Size' } },
      rows: [['size']],
    },
    range: {
      controls: { max: { kind: 'slider', label: 'Max', max: 9, min: 1 } },
      rows: [['max']],
    },
  },
}

const { color, paint, width } = MARK_GROUP_FORM.controls
const { by, createVariant, switch: scaleSwitch, variants } = SCALE_GROUP_FORM

/**
 * Takes a form of the given type, so the compiler checks it in place.
 * @param form Form to check.
 */
function checkForm<TForm>(form: TForm): TForm {
  return form
}

// ===== TESTS =================================================================
test('accepts a complete form, with and without variants', () => {
  const solid: Paint = { hex: null, kind: 'solid', opacity: 1 }
  const mark: Mark = {
    color: { hex: null, opacity: 1 },
    paint: solid,
    width: 1,
    wrap: true,
  }
  expect(getGroupFormIssues(MARK_GROUP_FORM, mark)).toEqual([])
  expect(
    getGroupFormIssues(SCALE_GROUP_FORM, { mode: 'fixed', size: 1 }),
  ).toEqual([])
})

test('refuses a form that leaves out a key or a variant', () => {
  // @ts-expect-error `wrap` has no control and is not the eye
  checkForm<GroupForm<Mark>>({
    controls: { color, paint, width },
    rows: [['color'], ['paint'], ['width']],
  })
  // The same form is sound once `wrap` is the eye.
  checkForm<GroupForm<Mark>>({
    controls: { color, paint, width },
    eye: 'wrap',
    rows: [['color'], ['paint'], ['width']],
  })
  checkForm<GroupForm<Scale>>({
    by,
    createVariant,
    switch: scaleSwitch,
    // @ts-expect-error `range` has no form
    variants: { fixed: variants.fixed },
  })
  // @ts-expect-error nothing creates the value of the chosen variant
  checkForm<GroupForm<Scale>>({ by, switch: scaleSwitch, variants })
})

test('refuses a control that does not fit the value', () => {
  // @ts-expect-error a text field for a number
  checkForm<ControlForm<number>>({ kind: 'text', label: 'Width' })
  // @ts-expect-error a gradient where only a color is allowed
  checkForm<ControlForm<Color>>({ kind: 'paint', label: 'Color' })
  // @ts-expect-error only a color where a gradient is allowed
  checkForm<ControlForm<Paint>>({ kind: 'color', label: 'Paint' })
})

test('refuses a segmented control for a value that may be Auto', () => {
  const options = [{ label: 'Top', value: 'top' as const }]
  const form = { kind: 'segmented' as const, label: 'Side', options }
  checkForm<ControlForm<'top'>>(form)
  // @ts-expect-error null is Auto, which a segmented control cannot show
  checkForm<ControlForm<'top' | null>>(form)
})

test('asks for a key when a select chooses whole blocks', () => {
  const options = [{ label: 'A–Z', value: { by: 'name' as const } }]
  const form = { kind: 'select' as const, label: 'Sort', options }
  checkForm<ControlForm<Sort>>({ ...form, getKey: ({ by }) => by })
  // @ts-expect-error a copy of a block is not the same object
  checkForm<ControlForm<Sort>>(form)
  // @ts-expect-error plain values need no key
  checkForm<ControlForm<'name'>>({ ...form, getKey: String, options: [] })
})

test('asks for a label, except for an inner block', () => {
  // @ts-expect-error the label is missing
  checkForm<ControlForm<number>>({ kind: 'number' })
  checkForm<ControlForm<Mark>>({ form: MARK_GROUP_FORM, kind: 'group' })
})

test('takes a row label over a pair, never over one field', () => {
  type Point = { x: number; y: number }
  const x = { icon: LetterX, kind: 'number' as const, label: 'X position' }
  const y = { icon: LetterY, kind: 'number' as const, label: 'Y position' }
  checkForm<GroupForm<Point>>({
    controls: { x, y },
    rows: [{ keys: ['x', 'y'], label: 'Position' }],
  })
  checkForm<GroupForm<Point>>({
    controls: { x, y },
    // @ts-expect-error a label stands over a pair, not over one field
    rows: [{ keys: ['x'], label: 'Position' }, ['y']],
  })
})
