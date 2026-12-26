import { describe, expect, it } from 'vitest'

import { resolveChartAppearance } from '@/charts/appearance/resolveChartAppearance'
import {
  DEFAULT_CHART_APPEARANCE,
  DEFAULT_CHART_DATA,
} from '@/charts/chartDefinition'
import { resolveChartData } from '@/charts/data/resolveChartData'
import { DEFAULT_NUMBER_FORMAT } from '@/shared/blocks/numberFormat'
import { resolveStyle } from '@/style/resolveStyle'
import { GRAPHITE } from '@/style/styleRecipes'
import { createTooltipFormatter } from './createTooltipFormatter'
import { HIGHLIGHT_SERIES_PREFIX } from './plot/selectionStyle'

import type { ChartEncoding, ChartType } from '@/charts/chartTypeDefinitions'
import type { DataField } from '@/datasets/types'
import type { DataSelection } from '@/queries/selection/dataSelection'

// ===== EXAMPLES ==============================================================
const fields: DataField[] = [
  {
    name: 'region',
    native_grain: null,
    physical_type: 'string',
    semantic_role: 'dimension',
  },
  {
    name: 'sales',
    native_grain: null,
    physical_type: 'float',
    semantic_role: 'measure',
  },
  {
    name: 'units',
    native_grain: null,
    physical_type: 'integer',
    semantic_role: 'measure',
  },
]

const selection: DataSelection = {
  filters: [{ field: 'region', kind: 'values', values: ['North'] }],
  sourceVisualId: 'source',
}

// ===== HELPERS ===============================================================
/**
 * Tooltip formatter of a chart whose tooltip shows euros.
 * @param type Type of the chart.
 * @param encoding Fields on the encodings of the chart.
 * @param visualId Id of the chart; "source" is the selecting one.
 * @returns The formatter, with a selection of the North region.
 */
function createFormatter(
  type: ChartType,
  encoding: ChartEncoding,
  visualId = 'other',
) {
  const data = resolveChartData(
    { data: { ...DEFAULT_CHART_DATA, encoding }, type },
    fields,
  )
  const { tooltip } = DEFAULT_CHART_APPEARANCE
  const appearance = {
    ...DEFAULT_CHART_APPEARANCE,
    tooltip: {
      ...tooltip,
      numberFormat: { ...DEFAULT_NUMBER_FORMAT, type: 'EUR' as const },
    },
  }
  return createTooltipFormatter({
    appearance: resolveChartAppearance(
      { appearance },
      data,
      resolveStyle(GRAPHITE),
    ),
    data,
    selection,
    visualId,
  })
}

// ===== TESTS =================================================================
describe('createTooltipFormatter', () => {
  const bar = { x: 'region', y: 'sales' }
  const params = [
    { axisValue: 'North', color: '#199E8A', seriesId: 'base', value: 1200 },
    {
      axisValue: 'North',
      color: '#199E8A',
      seriesId: `${HIGHLIGHT_SERIES_PREFIX}base`,
      value: 300,
    },
  ]

  it('names the value after its aggregation, in the tooltip format', () => {
    const content = createFormatter('bar', bar)(params.slice(0, 1))
    expect(content).toEqual({
      heading: 'North',
      rows: [{ color: '#199E8A', label: 'Sum of sales', value: '€1,200.00' }],
    })
  })

  it('names the selected part after the selection', () => {
    const content = createFormatter('bar', bar)(params)
    expect(content?.rows.map(({ label }) => label)).toEqual([
      'Sum of sales',
      'North',
    ])
  })

  it('leaves the selected part out in the chart that selected', () => {
    const content = createFormatter('bar', bar, 'source')(params)
    expect(content?.rows).toHaveLength(1)
  })

  it('shows one line per field of a point', () => {
    const formatter = createFormatter('scatter', {
      size: 'units',
      x: 'units',
      y: 'sales',
    })
    const content = formatter({ value: [4, 1200, 4, null] })
    expect(content).toEqual({
      heading: null,
      rows: [
        { label: 'units', value: '4' },
        { label: 'sales', value: '€1,200.00' },
        { label: 'units', value: '4' },
      ],
    })
  })
})
