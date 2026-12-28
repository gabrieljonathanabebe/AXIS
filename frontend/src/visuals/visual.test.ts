import { expect, test } from 'vitest'

import { cardDefinition } from '@/cards/cardDefinition'
import {
  chartDefinition,
  DEFAULT_CHART_APPEARANCE,
} from '@/charts/chartDefinition'
import { getSectionFormIssues } from '@/shared/ui/form/formRules'
import { getNullPaths } from '@/style/getNullPaths'
import { resolveStyle } from '@/style/resolveStyle'
import { STYLE_RECIPES } from '@/style/styleRecipes'
import { CONTAINER_SECTION_FORM, resolveContainer } from './container'
import { getVisualDefinition } from './registry'
import { resolveTitle, TITLE_SECTION_FORM } from './titleSection'
import {
  copyVisual,
  createVisual,
  findVisual,
  getVisualTitle,
  updateVisual,
} from './visual'

import type { ChartAppearance } from '@/charts/chartDefinition'
import type { Place } from '@/shared/blocks/place'
import type { VisualKind } from './visual'

// ===== EXAMPLES ==============================================================
const PLACE: Place = {
  position: { x: 0, y: 0 },
  size: { height: 42, width: 30 },
}

const CHART = createVisual('chart', 'bar', { datasetId: 'sales' }, PLACE)

// ===== TESTS =================================================================
test('creates a visual from the defaults of its kind', () => {
  expect(CHART.data).toEqual({
    ...chartDefinition.defaultData,
    datasetId: 'sales',
  })
  expect(CHART.container).toMatchObject(PLACE)
})

test('starts with data labels only where the type asks for them', () => {
  const pie = createVisual('chart', 'pie', {}, PLACE)
  expect(pie.id).not.toBe(CHART.id)
  expect(pie.appearance).toMatchObject({ marks: { labels: { visible: true } } })
  expect(CHART.appearance).toMatchObject({
    marks: { labels: { visible: false } },
  })
})

test('takes only types and blueprints of the right kind', () => {
  // @ts-expect-error A card has no bars.
  createVisual('card', 'bar', {}, PLACE)
  const definitions = {
    // @ts-expect-error The blueprint of a card is not that of a chart.
    chart: cardDefinition,
    card: cardDefinition,
  } satisfies { [K in VisualKind]: { kind: K } }
  expect(definitions.chart.kind).toBe('card')
})

test('changes only the parts of a patch with new content', () => {
  const moved = updateVisual(CHART, { container: { position: { x: 5, y: 0 } } })
  expect(moved.container.position).toEqual({ x: 5, y: 0 })
  expect(moved.data).toBe(CHART.data)
  expect(moved.appearance).toBe(CHART.appearance)
  const position = { ...PLACE.position }
  expect(updateVisual(CHART, { container: { position } })).toBe(CHART)
})

test('a value deep in the marks changes only the appearance', () => {
  const { legend, marks } = structuredClone(DEFAULT_CHART_APPEARANCE)
  marks.barShape.width = 40
  const updated = updateVisual(CHART, { appearance: { legend, marks } })
  const appearance = updated.appearance as ChartAppearance
  expect(appearance.marks).toEqual(marks)
  expect(appearance.legend).toBe(DEFAULT_CHART_APPEARANCE.legend)
  expect(updated.data).toBe(CHART.data)
  expect(updated.container).toBe(CHART.container)
  expect(updated.title).toBe(CHART.title)
})

test('changes the type and keeps everything else', () => {
  const line = updateVisual(CHART, { type: 'line' })
  expect(line).toEqual({ ...CHART, type: 'line' })
})

test('copies a visual into the next free place', () => {
  const copy = copyVisual(CHART, [CHART])
  expect(copy.container.position).toEqual({ x: 30, y: 0 })
  expect(copy.data).toBe(CHART.data)
  expect(findVisual([CHART, copy], copy.id)).toBe(copy)
  expect(findVisual([CHART], copy.id)).toBeNull()
  expect(findVisual([CHART], null)).toBeNull()
})

test('shows its own title, else the default of its kind', () => {
  const data = getVisualDefinition('chart').resolveData(CHART, [])
  expect(getVisualTitle(CHART, data)).toBe('Untitled Chart')
  const named = updateVisual(CHART, { title: { text: 'Revenue' } })
  expect(getVisualTitle(named, data)).toBe('Revenue')
})

test('the shared sections edit each key once', () => {
  const { container, title } = CHART
  expect(getSectionFormIssues(CONTAINER_SECTION_FORM, container)).toEqual([])
  expect(getSectionFormIssues(TITLE_SECTION_FORM, title)).toEqual([])
})

test.each(STYLE_RECIPES)('a new visual keeps no null of $name', (recipe) => {
  const style = resolveStyle(recipe)
  const container = resolveContainer(CHART.container, style)
  expect(getNullPaths(container)).toEqual([])
  // What stays is the default title.
  expect(getNullPaths(resolveTitle(CHART.title, style))).toEqual(['text'])
})
