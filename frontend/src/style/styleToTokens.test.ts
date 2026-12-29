import { expect, test } from 'vitest'

import { resolveStyle } from './resolveStyle'
import { STYLE_RECIPES } from './styleRecipes'
import { styleToTokens } from './styleToTokens'

test.each(STYLE_RECIPES)('takes the colors of the style: $name', (recipe) => {
  const style = resolveStyle(recipe)
  expect(styleToTokens(style)).toMatchObject({
    '--color-accent': recipe.accent,
    '--color-background': recipe.page.base,
    '--color-selection': recipe.scheme === 'dark' ? '#7CB8FF' : '#0A6FD0',
    '--color-text-inverse': recipe.page.base,
    '--color-text-primary': style.colors.text,
  })
})
