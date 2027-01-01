import { expect, test, vi } from 'vitest'

import { resolveStyle } from '@/style/resolveStyle'
import { STYLE_RECIPES } from '@/style/styleRecipes'
import { createVisual } from './visual'
import { createFormContext, getVisualSections } from './visualSections'

import type { Visual } from './visual'

// ===== EXAMPLES ==============================================================
const PLACE = { position: { x: 0, y: 0 }, size: { height: 42, width: 30 } }
const STYLE = resolveStyle(STYLE_RECIPES[0])
const BAR = createVisual('chart', 'bar', {}, PLACE)

/**
 * Lists the sections of a visual without a dataset.
 * @param visual Visual to edit.
 * @param onUpdate Takes the patches.
 */
function getSections(visual: Visual, onUpdate = vi.fn()) {
  return getVisualSections(createFormContext(visual, [], STYLE), onUpdate)
}

/** Keys of the sections of a visual, in their order. */
function getKeys(visual: Visual): string[] {
  return getSections(visual).map(({ form }) => form.key)
}

// ===== TESTS =================================================================
test('shows the shared sections first and only what the setup reads', () => {
  expect(getKeys(BAR)).toEqual([
    'container',
    'title',
    'marks',
    'xAxis',
    'yAxis',
    'tooltip',
  ])
  expect(getKeys(createVisual('chart', 'pie', {}, PLACE))).toEqual([
    'container',
    'title',
    'marks',
    'legend',
    'tooltip',
  ])
  expect(getKeys(createVisual('card', 'singleValue', {}, PLACE))).toEqual([
    'container',
    'title',
    'value',
  ])
})

test('gives each section its stored value and the one that applies', () => {
  const [container] = getSections(BAR)
  expect(container.part.value).toMatchObject({ material: null })
  expect(container.part.resolved).toMatchObject({
    material: expect.objectContaining({ grain: expect.anything() }),
  })
})

test('turns a change into a patch of the part it belongs to', () => {
  const onUpdate = vi.fn()
  const sections = getSections(BAR, onUpdate)
  sections[1].part.onChange('title')
  sections[2].part.onChange('marks')
  expect(onUpdate.mock.calls).toEqual([
    [{ title: 'title' }],
    [{ appearance: { marks: 'marks' } }],
  ])
})
