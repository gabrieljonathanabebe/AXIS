import { expect, test } from 'vitest'

import { createAxisSectionForm } from '@/charts/appearance/axes/axis'
import { COLOR_SCALE_SECTION_FORM } from '@/charts/appearance/colorScale/colorScale'
import {
  getLegendSymbolOptions,
  LEGEND_SECTION_FORM,
} from '@/charts/appearance/legend/legend'
import { getPlacementOptions } from '@/charts/appearance/marks/dataLabels'
import { MARK_KEYS, MARKS_SECTION_FORM } from '@/charts/appearance/marks/marks'
import { TOOLTIP_SECTION_FORM } from '@/charts/appearance/tooltip/tooltip'
import {
  DEFAULT_CHART_APPEARANCE,
  DEFAULT_CHART_DATA,
} from '@/charts/chartDefinition'
import { chartTypeDefinitions } from '@/charts/chartTypeDefinitions'
import { resolveChartData } from '@/charts/data/resolveChartData'
import { getSectionFormIssues } from '@/shared/ui/form/formRules'
import { resolveStyle } from '@/style/resolveStyle'
import { GRAPHITE } from '@/style/styleRecipes'

import type { ChartFormContext } from '@/charts/chartDefinition'
import type { ChartType } from '@/charts/chartTypeDefinitions'

// ===== EXAMPLES ==============================================================
const { colorScale, legend, marks, tooltip, xAxis, yAxis } =
  DEFAULT_CHART_APPEARANCE

const CHART_TYPES = Object.keys(chartTypeDefinitions) as ChartType[]

// ===== HELPERS ===============================================================
/**
 * Builds what the forms of a new chart read; the blueprint stays out,
 * as the options do not read it.
 * @param type Type of the chart.
 * @returns Setup, style and the chart of the forms.
 */
function createContext(type: ChartType): ChartFormContext {
  const data = resolveChartData({ data: DEFAULT_CHART_DATA, type }, [])
  return {
    setup: { data, type: data.type },
    style: resolveStyle(GRAPHITE),
    visual: { appearance: DEFAULT_CHART_APPEARANCE },
  } as ChartFormContext
}

// ===== TESTS =================================================================
test.each([
  ['marks', MARKS_SECTION_FORM, marks],
  ['x axis', createAxisSectionForm('x'), xAxis],
  ['y axis', createAxisSectionForm('y'), yAxis],
  ['legend', LEGEND_SECTION_FORM, legend],
  ['color scale', COLOR_SCALE_SECTION_FORM, colorScale],
  ['tooltip', TOOLTIP_SECTION_FORM, tooltip],
])('the %s section edits each key once', (_name, form, value) => {
  expect(getSectionFormIssues(form, value)).toEqual([])
})

test.each(CHART_TYPES)('a %s chart shows the groups of its mark', (type) => {
  const data = resolveChartData({ data: DEFAULT_CHART_DATA, type }, [])
  const setup = { data, type: data.type }
  const shown = MARKS_SECTION_FORM.groups
    .filter((group) => group.when?.(setup) ?? true)
    .map((group) => group.key)
  const read = MARK_KEYS[data.type.mark].filter((key) => {
    return key !== 'sliceShape' || data.type.hasHole
  })
  expect(shown.toSorted()).toEqual(read.toSorted())
})

test.each([
  ['scatter', 'Auto (Right)', 'Auto (Circle)'],
  ['line', 'Auto (Top)', 'Auto (Line)'],
  ['bar', 'Auto (Top)', 'Auto (Square)'],
  ['pie', 'Auto (Outside)', 'Auto (Square)'],
])('Auto on a %s chart names what it means', (type, placement, symbol) => {
  const context = createContext(type as ChartType)
  expect(getPlacementOptions(context)[0].label).toBe(placement)
  expect(getLegendSymbolOptions(context)[0].label).toBe(symbol)
})

test('Auto keeps its name while the chart has a value of its own', () => {
  const context = createContext('bar')
  const items = { ...legend.items, symbol: 'circle' as const }
  const labels = { ...marks.labels, placement: 'inside' as const }
  context.visual.appearance = {
    ...DEFAULT_CHART_APPEARANCE,
    legend: { ...legend, items },
    marks: { ...marks, labels },
  }
  expect(getPlacementOptions(context)[0].label).toBe('Auto (Top)')
  expect(getLegendSymbolOptions(context)[0].label).toBe('Auto (Square)')
})
