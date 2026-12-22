import { expect, expectTypeOf, test } from 'vitest'

import { getSectionFormIssues } from '@/shared/ui/form/formRules'
import { GRAPHITE, STYLE_RECIPES, STYLE_SECTION_FORM } from './styleRecipes'

import type { SectionForm } from '@/shared/ui/form/Section'
import type { ResolvedStyle } from './resolveStyle'
import type { StyleRecipe } from './styleRecipes'

/** What the form gets from the dashboard, which lies in a layer above. */
type DashboardContext = {
  dashboard: { style: StyleRecipe }
  setup: never
  style: ResolvedStyle
}

test('edits the style of a dashboard once', () => {
  const value = { style: GRAPHITE }
  expect(getSectionFormIssues(STYLE_SECTION_FORM, value)).toEqual([])
})

test('fits into the sections of a dashboard', () => {
  expectTypeOf(STYLE_SECTION_FORM).toExtend<
    SectionForm<{ style: StyleRecipe }, DashboardContext>
  >()
})

test('tells every style apart by its id', () => {
  const ids = STYLE_RECIPES.map(({ id }) => id)
  expect(new Set(ids).size).toBe(ids.length)
})
