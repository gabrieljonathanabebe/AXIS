import { isRadialChartType } from '@/legacy/charts/chartDefinitions'
import {
  getDefaultAxisTitle,
  getDefaultColorScaleTitle,
} from '@/legacy/charts/getChartTitle'
import { getColorEncodingMode } from '@/legacy/charts/getColorEncodingMode'
import { getDateAxis } from '@/legacy/charts/getEffectiveTimeGrain'
import { isLegendRelevant } from '@/legacy/charts/isLegendRelevant'
import { getVisibility } from '@/legacy/shared/ui/groups/getVisibility'
import AxisElement from './AxisElement'
import ColorScaleElement from './ColorScaleElement'
import LegendElement from './LegendElement'
import MarksElement from './marks/MarksElement'

import type {
  ChartActions,
  ChartFormatElement,
  ChartInstance,
} from '@/legacy/charts/types'
import type {
  ObjectFormatElementEntry,
  ObjectPanelProps,
} from '@/legacy/objects/object'
import type { FormatVisibility } from '@/legacy/shared/ui/groups/Group'

// ===== TYPES =================================================================
/** What every element of a chart gets in the format panel. */
type ChartFormatElementProps = ObjectPanelProps<ChartInstance, ChartActions>

/** One element of a chart in the format panel. */
type ChartFormatElementEntry = ObjectFormatElementEntry<
  ChartInstance,
  ChartActions,
  ChartFormatElement
>

/** Parts of the appearance that an eye in the panel head shows or hides. */
type VisibleAppearanceKey = 'colorScale' | 'legend' | 'xAxis' | 'yAxis'

// ===== HELPERS ===============================================================
/**
 * Eye of an element that keeps its own `visible`, e.g. the legend.
 * @param key Part of the appearance the element formats.
 * @param props Chart and its actions.
 * @returns The visibility of the part for the panel head.
 */
function getAppearanceVisibility(
  key: VisibleAppearanceKey,
  { actions, object: chart }: ChartFormatElementProps,
): FormatVisibility {
  return getVisibility({
    value: chart.spec.appearance[key],
    onChange: (value) => actions.setAppearance(key, value),
  })
}

/**
 * Entry of one axis, with its labels as a group; both axes show only on
 * cartesian charts.
 * @param axis Axis the entry formats.
 * @returns Its label, eye and groups.
 */
function createAxisEntry(axis: 'x' | 'y'): ChartFormatElementEntry {
  const key = axis === 'x' ? 'xAxis' : 'yAxis'
  const label = axis === 'x' ? 'X Axis' : 'Y Axis'
  return {
    label,
    groups: [axis === 'x' ? 'xAxisLabels' : 'yAxisLabels'],
    isShown: (chart) => !isRadialChartType(chart.type),
    visibility: (props) => getAppearanceVisibility(key, props),
    render: ({ actions, fields, object: chart }) => (
      <AxisElement
        axis={axis}
        dateAxis={
          axis === 'x' ? getDateAxis(chart.spec.data, fields) : undefined
        }
        defaultTitle={getDefaultAxisTitle(chart, fields, axis)}
        label={label}
        value={chart.spec.appearance[key]}
        onChange={(value) => actions.setAppearance(key, value)}
      />
    ),
  }
}

// ===== TABLE =================================================================
/**
 * Elements of a chart in the format panel in reading order: marks, the
 * axes of cartesian charts, a relevant legend and a continuous color
 * scale; small elements like the data labels are their groups.
 */
export const chartFormatElements = {
  marks: {
    label: 'Marks',
    groups: ['dataLabels', 'tooltip'],
    render: ({ actions, fields, object: chart, style }) => (
      <MarksElement
        actions={actions}
        chart={chart}
        fields={fields}
        style={style}
      />
    ),
  },
  xAxis: createAxisEntry('x'),
  yAxis: createAxisEntry('y'),
  legend: {
    label: 'Legend',
    isShown: isLegendRelevant,
    visibility: (props) => getAppearanceVisibility('legend', props),
    render: ({ actions, object: chart }) => (
      <LegendElement
        value={chart.spec.appearance.legend}
        onChange={(value) => actions.setAppearance('legend', value)}
      />
    ),
  },
  colorScale: {
    label: 'Color Scale',
    groups: ['colorScaleTitle', 'colorScaleLabels'],
    isShown: (chart, fields) => {
      const { encoding } = chart.spec.data
      return getColorEncodingMode(chart.type, encoding, fields) === 'continuous'
    },
    visibility: (props) => getAppearanceVisibility('colorScale', props),
    render: ({ actions, object: chart }) => (
      <ColorScaleElement
        defaultTitle={getDefaultColorScaleTitle(chart)}
        value={chart.spec.appearance.colorScale}
        onChange={(value) => actions.setAppearance('colorScale', value)}
      />
    ),
  },
} satisfies Partial<Record<ChartFormatElement, ChartFormatElementEntry>>
