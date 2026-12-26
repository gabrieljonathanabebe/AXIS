import { expect, test } from 'vitest'

import {
  chartDefinition,
  DEFAULT_CHART_APPEARANCE,
  DEFAULT_CHART_DATA,
} from './chartDefinition'
import { chartTypeDefinitions } from './chartTypeDefinitions'
import { getChartFieldSlots } from './data/chartFieldSlots'
import { resolveChartData } from './data/resolveChartData'

import type { DataField } from '@/datasets/types'

// ===== EXAMPLES ==============================================================
/** A date, a measure to sum up and a measure to color by. */
const FIELDS: DataField[] = [
  {
    name: 'day',
    native_grain: 'day',
    physical_type: 'date',
    semantic_role: 'temporal',
  },
  {
    name: 'sales',
    native_grain: null,
    physical_type: 'float',
    semantic_role: 'measure',
  },
  {
    name: 'profit',
    native_grain: null,
    physical_type: 'float',
    semantic_role: 'measure',
  },
]

// ===== TESTS =================================================================
test('edits every key of data exactly once', () => {
  const { setup, slotSettings } = chartDefinition
  const edited = [
    'encoding', // the field slots, through setField
    ...Object.keys(slotSettings),
    ...setup.flatMap((entry) => {
      return entry.key === undefined
        ? Object.keys(entry.form.controls)
        : [entry.key]
    }),
  ]
  // The dataset changes only by dropping a field (10.3).
  const keys = Object.keys(DEFAULT_CHART_DATA).filter((key) => {
    return key !== 'datasetId'
  })
  expect(edited.toSorted()).toEqual(keys.toSorted())
})

test('has a control for every setting a slot shows', () => {
  const chart = {
    data: {
      ...DEFAULT_CHART_DATA,
      encoding: { color: 'profit', x: 'day', y: 'sales' },
    },
    type: 'bar' as const,
  }
  const slots = getChartFieldSlots(chart, resolveChartData(chart, FIELDS))
  const shown = slots.flatMap(({ settings }) => settings)
  expect(shown.toSorted()).toEqual(
    Object.keys(chartDefinition.slotSettings).toSorted(),
  )
})

test('has one section per part of the look, in its order', () => {
  expect(chartDefinition.sections.map(({ key }) => key)).toEqual(
    Object.keys(DEFAULT_CHART_APPEARANCE),
  )
})

test('starts with data labels only on pie and donut', () => {
  const withLabels = Object.entries(chartTypeDefinitions)
    .filter(([, type]) => {
      return chartDefinition.createAppearance?.(type).marks.labels.visible
    })
    .map(([key]) => key)
  expect(withLabels.toSorted()).toEqual(['donut', 'pie'])
})

test('changes nothing else when a chart is created', () => {
  const { marks } = DEFAULT_CHART_APPEARANCE
  const appearance = chartDefinition.createAppearance?.(
    chartTypeDefinitions.pie,
  )
  expect(appearance).toEqual({
    ...DEFAULT_CHART_APPEARANCE,
    marks: { ...marks, labels: { ...marks.labels, visible: true } },
  })
})
