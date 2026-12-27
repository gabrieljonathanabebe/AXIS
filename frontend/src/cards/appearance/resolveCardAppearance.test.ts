import { expect, test } from 'vitest'

import { DEFAULT_CARD_APPEARANCE } from '@/cards/cardDefinition'
import { getNullPaths } from '@/style/getNullPaths'
import { resolveStyle } from '@/style/resolveStyle'
import { GRAPHITE, STYLE_RECIPES } from '@/style/styleRecipes'
import { resolveCardAppearance } from './resolveCardAppearance'

import type { CardAppearance } from '@/cards/cardDefinition'

test.each(STYLE_RECIPES)('a new card keeps no null of $name', (recipe) => {
  const card = { appearance: DEFAULT_CARD_APPEARANCE }
  const nulls = getNullPaths(resolveCardAppearance(card, resolveStyle(recipe)))
  // What stays is the default caption and what the number type decides.
  expect(nulls.toSorted()).toEqual([
    'value.caption.text',
    'value.numberFormat.decimals',
    'value.numberFormat.type',
  ])
})

test('mutes the caption and keeps a color of its own', () => {
  const { value } = DEFAULT_CARD_APPEARANCE
  const color = { hex: '#FF0000', opacity: 0.5 }
  const appearance: CardAppearance = {
    value: { ...value, textStyle: { ...value.textStyle, color } },
  }
  const style = resolveStyle(GRAPHITE)
  const resolved = resolveCardAppearance({ appearance }, style).value
  expect(resolved.textStyle.color).toEqual(color)
  expect(resolved.caption.textStyle.color.hex).toBe(style.colors.textMuted)
})
