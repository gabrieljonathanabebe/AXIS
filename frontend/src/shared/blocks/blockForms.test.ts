import { expect, test } from 'vitest'

import {
  getGroupFormIssues,
  getSectionFormIssues,
} from '@/shared/ui/form/formRules'
import { FILL_GROUP_FORM } from './fill'
import { createMarkEffect, MARK_EFFECT_GROUP_FORM } from './markEffect'
import { DEFAULT_GRAIN, MATERIAL_GROUP_FORM } from './material'
import { DEFAULT_NUMBER_FORMAT, NUMBER_FORMAT_GROUP_FORM } from './numberFormat'
import { createSolidPaint } from './paint'
import { POSITION_GROUP_FORM } from './position'
import { DEFAULT_SHADOW, SHADOW_GROUP_FORM } from './shadow'
import { DEFAULT_SHAPE, SHAPE_GROUP_FORM } from './shape'
import { SIZE_GROUP_FORM } from './size'
import { DEFAULT_SPACING, SPACING_GROUP_FORM } from './spacing'
import { STROKE_GROUP_FORM } from './stroke'
import { SURFACE_GROUP_ENTRIES } from './surface'
import { createSurfaceShadow, SURFACE_SHADOW_GROUP_FORM } from './surfaceShadow'
import { TEXT_STYLE_GROUP_FORM } from './textStyle'
import { DEFAULT_TITLE, TITLE_GROUP_FORM } from './title'

import type { Material } from './material'
import type { Stroke } from './stroke'

// ===== EXAMPLES ==============================================================
const PAINT = createSolidPaint({ hex: null, opacity: 1 })

const DROP = createSurfaceShadow('drop')

const MATERIAL: Material = { blur: 0, fill: PAINT, grain: DEFAULT_GRAIN }

const STROKE: Stroke = {
  lineStyle: 'solid',
  paint: PAINT,
  visible: true,
  width: 1,
}

const SURFACE = {
  border: STROKE,
  material: MATERIAL,
  shadows: [DROP],
  shape: DEFAULT_SHAPE,
}

// ===== TESTS =================================================================
test.each([
  ['fill', FILL_GROUP_FORM, { paint: PAINT, visible: true }],
  ['glow', MARK_EFFECT_GROUP_FORM, createMarkEffect('glow')],
  ['mark shadow', MARK_EFFECT_GROUP_FORM, createMarkEffect('shadow')],
  ['material', MATERIAL_GROUP_FORM, MATERIAL],
  ['number format', NUMBER_FORMAT_GROUP_FORM, DEFAULT_NUMBER_FORMAT],
  ['position', POSITION_GROUP_FORM, { x: 0, y: 0 }],
  ['shadow', SHADOW_GROUP_FORM, DEFAULT_SHADOW],
  ['shape', SHAPE_GROUP_FORM, DEFAULT_SHAPE],
  ['size', SIZE_GROUP_FORM, { height: 1, width: 1 }],
  ['spacing', SPACING_GROUP_FORM, DEFAULT_SPACING],
  ['stroke', STROKE_GROUP_FORM, STROKE],
  ['surface shadow', SURFACE_SHADOW_GROUP_FORM, DROP],
  ['text style', TEXT_STYLE_GROUP_FORM, DEFAULT_TITLE.textStyle],
  ['title', TITLE_GROUP_FORM, DEFAULT_TITLE],
])('edits each key of the block once: %s', (_name, form, value) => {
  expect(getGroupFormIssues(form, value)).toEqual([])
})

test('edits each key of a surface in one group', () => {
  const form = { groups: SURFACE_GROUP_ENTRIES }
  expect(getSectionFormIssues(form, SURFACE)).toEqual([])
})
