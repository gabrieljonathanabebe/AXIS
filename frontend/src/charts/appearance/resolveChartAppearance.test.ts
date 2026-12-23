import { expect, test } from 'vitest'

import {
  DEFAULT_CHART_APPEARANCE,
  DEFAULT_CHART_DATA,
} from '@/charts/chartDefinition'
import { chartTypeDefinitions } from '@/charts/chartTypeDefinitions'
import { resolveChartData } from '@/charts/data/resolveChartData'
import { resolveStyle } from '@/style/resolveStyle'
import { GRAPHITE, STYLE_RECIPES } from '@/style/styleRecipes'
import { resolveChartAppearance } from './resolveChartAppearance'

import type { ChartAppearance } from '@/charts/chartDefinition'
import type { ChartType } from '@/charts/chartTypeDefinitions'

// ===== EXAMPLES ==============================================================
const CHART_TYPES = Object.keys(chartTypeDefinitions) as ChartType[]

/** Where numbers show; their format follows the field while null. */
const NUMBER_PLACES = [
  'colorScale.labels',
  'marks.labels',
  'tooltip',
  'xAxis.labels',
  'yAxis.labels',
]

/**
 * The null that stays after resolving; each means something when drawn,
 * e.g. the data color or the format of the field.
 */
const KEPT_NULLS = [
  'marks.area.paint.hex',
  'marks.color.scale.max',
  'marks.color.scale.min',
  'marks.fill.paint.hex',
  'marks.line.paint.hex',
  'marks.lineShape.points',
  ...['xAxis', 'yAxis'].flatMap((axis) => [
    `${axis}.labels.dateFormat`,
    `${axis}.labels.tickCount`,
    `${axis}.range.max`,
    `${axis}.range.min`,
    `${axis}.title.text`,
  ]),
  'colorScale.labels.dateFormat',
  'colorScale.labels.tickCount',
  'colorScale.title.text',
  ...NUMBER_PLACES.flatMap((place) => [
    `${place}.numberFormat.decimals`,
    `${place}.numberFormat.type`,
  ]),
]

// ===== HELPERS ===============================================================
/**
 * Lists where a value holds null, e.g. "xAxis.range.max".
 * @param value Value to search, a block or a list.
 * @param path Path of the value itself.
 * @returns The paths of all null inside.
 */
function getNullPaths(value: unknown, path = ''): string[] {
  if (value === null) {
    return [path]
  }
  if (typeof value !== 'object') {
    return []
  }
  return Object.entries(value).flatMap(([key, item]) => {
    return getNullPaths(item, path === '' ? key : `${path}.${key}`)
  })
}

/**
 * Resolves the look of a chart of one type in one style.
 * @param type Type of the chart.
 * @param appearance Appearance as stored, by default a new one.
 * @param recipe Style of the dashboard.
 * @returns The resolved appearance.
 */
function resolve(
  type: ChartType,
  appearance: ChartAppearance = DEFAULT_CHART_APPEARANCE,
  recipe = GRAPHITE,
): ChartAppearance {
  const data = resolveChartData({ data: DEFAULT_CHART_DATA, type }, [])
  return resolveChartAppearance({ appearance }, data, resolveStyle(recipe))
}

// ===== TESTS =================================================================
test.each(STYLE_RECIPES)('a new chart keeps no null of $name', (recipe) => {
  for (const type of CHART_TYPES) {
    const nulls = getNullPaths(resolve(type, undefined, recipe))
    expect(nulls.toSorted()).toEqual(KEPT_NULLS.toSorted())
  }
})

test.each([
  ['scatter', 'right', 'circle', 'bottom'],
  ['line', 'top', 'line', 'bottom'],
  ['bar', 'top', 'rect', 'bottom'],
  ['pie', 'right', 'rect', 'right'],
])('Auto on a %s chart', (type, placement, symbol, side) => {
  const { legend, marks } = resolve(type as ChartType)
  expect(marks.labels.placement).toBe(placement)
  expect(legend.items.symbol).toBe(symbol)
  expect(legend.anchor?.side).toBe(side)
})

test('keeps what a chart sets itself', () => {
  const { marks } = DEFAULT_CHART_APPEARANCE
  const palette = ['#000000', '#FFFFFF']
  const own: ChartAppearance = {
    ...DEFAULT_CHART_APPEARANCE,
    marks: {
      ...marks,
      color: { ...marks.color, palette },
      labels: { ...marks.labels, placement: 'inside' },
      pointShape: { ...marks.pointShape, symbol: 'diamond' },
    },
  }
  const resolved = resolve('scatter', own)
  expect(resolved.marks.color.palette).toBe(palette)
  expect(resolved.marks.color.single.hex).toBe('#000000')
  expect(resolved.marks.labels.placement).toBe('inside')
  expect(resolved.legend.items.symbol).toBe('diamond')
})
