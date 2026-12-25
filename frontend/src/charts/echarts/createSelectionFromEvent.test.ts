import { describe, expect, it } from 'vitest'

import { DEFAULT_CHART_DATA } from '@/charts/chartDefinition'
import { resolveChartData } from '@/charts/data/resolveChartData'
import {
  createSelectionFromBrush,
  createSelectionFromEvent,
} from './createSelectionFromEvent'

import type { ECElementEvent } from 'echarts'
import type { ChartEncoding, ChartType } from '@/charts/chartTypeDefinitions'
import type { DataField } from '@/datasets/types'

// ===== EXAMPLES ==============================================================
const fields: DataField[] = [
  {
    name: 'month',
    native_grain: 'month',
    physical_type: 'date',
    semantic_role: 'temporal',
  },
  {
    name: 'segment',
    native_grain: null,
    physical_type: 'string',
    semantic_role: 'dimension',
  },
  {
    name: 'profit',
    native_grain: null,
    physical_type: 'float',
    semantic_role: 'measure',
  },
  {
    name: 'margin',
    native_grain: null,
    physical_type: 'float',
    semantic_role: 'measure',
  },
]

// ===== HELPERS ===============================================================
/**
 * Resolved data of a chart on the example fields.
 * @param type Type of the chart.
 * @param encoding Fields on the encodings of the chart.
 * @returns The resolved data.
 */
function createData(type: ChartType, encoding: ChartEncoding) {
  return resolveChartData(
    { data: { ...DEFAULT_CHART_DATA, encoding }, type },
    fields,
  )
}

/**
 * Click event of ECharts on a mark.
 * @param event What the click hit.
 * @returns The event as ECharts reports it.
 */
function createClick(event: Partial<ECElementEvent>): ECElementEvent {
  return { componentType: 'series', dataIndex: 0, ...event } as ECElementEvent
}

// ===== TESTS =================================================================
describe('createSelectionFromEvent', () => {
  it('selects the category of a bar', () => {
    const data = createData('bar', { x: 'segment', y: 'profit' })
    const selection = createSelectionFromEvent(
      createClick({ name: 'Retail' }),
      data,
      'chart',
    )
    expect(selection).toEqual({
      filters: [{ field: 'segment', kind: 'values', values: ['Retail'] }],
      sourceVisualId: 'chart',
    })
  })

  it('selects the whole period of a date', () => {
    const data = createData('line', { x: 'month', y: 'profit' })
    const selection = createSelectionFromEvent(
      createClick({ name: '2025-03-01' }),
      data,
      'chart',
    )
    expect(selection?.filters).toEqual([
      {
        end: '2025-03-31',
        field: 'month',
        grain: 'month',
        kind: 'date_range',
        start: '2025-03-01',
      },
    ])
  })

  it('selects the color category of a point', () => {
    const data = createData('scatter', {
      color: 'segment',
      x: 'margin',
      y: 'profit',
    })
    const click = createClick({ name: '', seriesName: 'Retail' })
    expect(createSelectionFromEvent(click, data, 'chart')?.filters).toEqual([
      { field: 'segment', kind: 'values', values: ['Retail'] },
    ])
  })

  it('selects nothing off the marks', () => {
    const data = createData('bar', { x: 'segment', y: 'profit' })
    const click = createClick({ componentType: 'xAxis', name: 'Retail' })
    expect(createSelectionFromEvent(click, data, 'chart')).toBeNull()
  })
})

describe('createSelectionFromBrush', () => {
  it('selects both ranges, whichever way the area was drawn', () => {
    const data = createData('scatter', { x: 'margin', y: 'profit' })
    const event = {
      areas: [
        {
          coordRange: [
            [0.4, 0.1],
            [50, 10],
          ],
        },
      ],
    }
    expect(createSelectionFromBrush(event, data, 'chart')?.filters).toEqual([
      { field: 'margin', kind: 'range', max: 0.4, min: 0.1 },
      { field: 'profit', kind: 'range', max: 50, min: 10 },
    ])
  })
})
