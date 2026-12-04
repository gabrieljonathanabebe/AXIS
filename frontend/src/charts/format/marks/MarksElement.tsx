import { Fragment } from 'react'

import {
  getChartDefinition,
  isRadialChartType,
} from '@/charts/chartDefinitions'
import { getColorEncodingMode } from '@/charts/getColorEncodingMode'
import DataColorGroup from '../DataColorGroup'
import DataLabelsGroup from '../DataLabelsGroup'
import TooltipGroup from '../TooltipGroup'
import { getBarMarkGroups } from './barMarks'
import { getLineMarkGroups } from './lineMarks'
import { getPieMarkGroups } from './pieMarks'
import { getScatterMarkGroups } from './scatterMarks'

import type { ChartFormatProps, ChartType } from '@/charts/types'
import type {
  MarkGroupKey,
  MarkGroups,
  MarkGroupsProps,
} from './sharedMarkGroups'

// ===== CONSTANTS =============================================================
/**
 * Fixed order of the groups of the marks element, the same for every
 * chart type: Data color → Shape → Fill → Stroke → Effect → Points →
 * Labels → Tooltip. Data color says what the data color is; Fill, Area
 * and Line draw with it, a line in the place of the stroke.
 */
const MARK_GROUP_ORDER = [
  'dataColor',
  'shape',
  'fill',
  'stroke',
  'effect',
  'points',
  'dataLabels',
  'tooltip',
] satisfies MarkGroupKey[]

/** Groups each chart type adds; pie and donut share theirs. */
const chartTypeMarkGroups = {
  bar: getBarMarkGroups,
  donut: getPieMarkGroups,
  line: getLineMarkGroups,
  pie: getPieMarkGroups,
  scatter: getScatterMarkGroups,
} satisfies Record<ChartType, (props: MarkGroupsProps) => MarkGroups>

// ===== COMPONENT =============================================================
/**
 * Groups of the marks in the fixed order: the data color, the groups of
 * the chart type, last the data labels and the tooltip with their
 * subgroups. Places a chart type does not have drop out.
 * @param props Actions, chart, fields and style of the chart.
 */
function MarksElement(formatProps: ChartFormatProps) {
  const { actions, chart, fields } = formatProps
  const isRadial = isRadialChartType(chart.type)
  const isScaled =
    getColorEncodingMode(chart.type, chart.spec.data.encoding, fields) ===
    'continuous'
  const groups: MarkGroups = {
    ...chartTypeMarkGroups[chart.type]({ actions, chart, isScaled }),
    dataColor: <DataColorGroup {...formatProps} />,
    dataLabels: (
      <DataLabelsGroup
        isRadial={isRadial}
        positions={getChartDefinition(chart.type).dataLabelPositions}
        value={chart.spec.appearance.dataLabels}
        onChange={(value) => actions.setAppearance('dataLabels', value)}
      />
    ),
    tooltip: (
      <TooltipGroup
        appearance={chart.spec.appearance.tooltip}
        showTrigger={!isRadial}
        value={chart.spec.interaction.tooltip}
        onAppearanceChange={(value) => actions.setAppearance('tooltip', value)}
        onChange={(value) => actions.setInteraction('tooltip', value)}
      />
    ),
  }
  return (
    <>
      {MARK_GROUP_ORDER.map((key) => (
        <Fragment key={key}>{groups[key]}</Fragment>
      ))}
    </>
  )
}

export default MarksElement
