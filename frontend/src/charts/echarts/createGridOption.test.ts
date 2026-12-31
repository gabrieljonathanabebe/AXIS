import { expect, test } from 'vitest'

import { DEFAULT_CHART_APPEARANCE } from '@/charts/chartDefinition'
import { getPlotInsets } from './createGridOption'

const { labels } = DEFAULT_CHART_APPEARANCE.marks

test('keeps a line more above the plot for data labels on top', () => {
  const { top } = getPlotInsets('cartesian', labels)
  const onTop = { ...labels, placement: 'top', visible: true } as const
  expect(getPlotInsets('cartesian', onTop).top).toBe(
    top + labels.textStyle.fontSize,
  )
  expect(getPlotInsets('cartesian', { ...onTop, visible: false }).top).toBe(top)
  expect(
    getPlotInsets('cartesian', { ...onTop, placement: 'inside' }).top,
  ).toBe(top)
  expect(getPlotInsets('radial', onTop).top).toBe(0)
})
