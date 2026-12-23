import { expect, test } from 'vitest'

import { createAxisSectionForm } from '@/charts/appearance/axes/axis'
import { COLOR_SCALE_SECTION_FORM } from '@/charts/appearance/colorScale/colorScale'
import { LEGEND_SECTION_FORM } from '@/charts/appearance/legend/legend'
import { MARK_KEYS, MARKS_SECTION_FORM } from '@/charts/appearance/marks/marks'
import { TOOLTIP_SECTION_FORM } from '@/charts/appearance/tooltip/tooltip'
import {
  DEFAULT_CHART_APPEARANCE,
  DEFAULT_CHART_DATA,
} from '@/charts/chartDefinition'
import { chartTypeDefinitions } from '@/charts/chartTypeDefinitions'
import { resolveChartData } from '@/charts/data/resolveChartData'
import { getSectionFormIssues } from '@/shared/ui/form/formRules'

import type { ChartType } from '@/charts/chartTypeDefinitions'

// ===== EXAMPLES ==============================================================
const { colorScale, legend, marks, tooltip, xAxis, yAxis } =
  DEFAULT_CHART_APPEARANCE

const CHART_TYPES = Object.keys(chartTypeDefinitions) as ChartType[]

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
