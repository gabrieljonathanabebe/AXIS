import { expect, test } from 'vitest'

import { getSectionFormIssues } from '@/shared/ui/form/formRules'
import { getNullPaths } from '@/style/getNullPaths'
import { resolveStyle } from '@/style/resolveStyle'
import { GRAPHITE, STYLE_RECIPES } from '@/style/styleRecipes'
import { DEFAULT_DASHBOARD } from './dashboard'
import { PAGE_SECTION_FORM, resolvePage } from './page'

const { page } = DEFAULT_DASHBOARD

test('the page section edits each key once', () => {
  expect(getSectionFormIssues(PAGE_SECTION_FORM, page)).toEqual([])
})

test.each(STYLE_RECIPES)('a new page keeps no null of $name', (recipe) => {
  expect(getNullPaths(resolvePage(page, resolveStyle(recipe)))).toEqual([])
})

test('keeps a background of its own, also an empty one', () => {
  const empty = { ...page, background: [] }
  expect(resolvePage(empty, resolveStyle(GRAPHITE))).toEqual(empty)
})
