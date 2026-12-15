import AggregationGroup from './AggregationGroup'
import EncodingsGroup from './EncodingsGroup'

import type { ChartActions, ChartInstance } from '@/legacy/charts/types'
import type { ObjectPanelProps } from '@/legacy/objects/object'

/**
 * Draws the data groups of a chart in the Build panel: chart type and
 * encodings, then the aggregation.
 * @param props The chart, its actions and the dataset fields.
 * @returns The groups below each other.
 */
export function renderChartData({
  actions,
  fields,
  object: chart,
}: ObjectPanelProps<ChartInstance, ChartActions>) {
  return (
    <>
      <EncodingsGroup actions={actions} chart={chart} fields={fields} />
      <AggregationGroup actions={actions} chart={chart} fields={fields} />
    </>
  )
}
