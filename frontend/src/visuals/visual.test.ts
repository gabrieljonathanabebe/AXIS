import { expect, test } from 'vitest'

import { cardDefinition } from '@/cards/cardDefinition'
import { chartDefinition } from '@/charts/chartDefinition'
import { getSectionFormIssues } from '@/shared/ui/form/formRules'
import { getNullPaths } from '@/style/getNullPaths'
import { resolveStyle } from '@/style/resolveStyle'
import { STYLE_RECIPES } from '@/style/styleRecipes'
import { CONTAINER_SECTION_FORM, resolveContainer } from './container'
import { createVisual } from './visual'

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

test('the container section edits each key once', () => {
  const issues = getSectionFormIssues(CONTAINER_SECTION_FORM, CHART.container)
  expect(issues).toEqual([])
})

test.each(STYLE_RECIPES)('a new container keeps no null of $name', (recipe) => {
  const container = resolveContainer(CHART.container, resolveStyle(recipe))
  expect(getNullPaths(container)).toEqual([])
})
