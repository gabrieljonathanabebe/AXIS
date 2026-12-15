import {
  getChartDefinition,
  hasAggregatedColor,
} from '@/legacy/charts/chartDefinitions'
import {
  getEffectiveAggregation,
  isCountOnly,
} from '@/legacy/charts/getEffectiveAggregation'
import {
  getAggregationOptions,
  GROUP_AGGREGATIONS,
} from '@/legacy/queries/aggregations'
import SelectControl from '@/legacy/shared/ui/controls/SelectControl'
import Group from '@/legacy/shared/ui/groups/Group'
import Row from '@/legacy/shared/ui/rows/Row'

import type { ChartFormatProps } from '@/legacy/charts/types'

// ===== PROPS =================================================================
type AggregationGroupProps = Pick<
  ChartFormatProps,
  'actions' | 'chart' | 'fields'
>

// ===== GLOBAL CONSTANTS ======================================================
const groupAggregationOptions = getAggregationOptions(GROUP_AGGREGATIONS)

const aggregationOptions = getAggregationOptions([
  'none',
  ...GROUP_AGGREGATIONS,
])

// ===== COMPONENT =============================================================
function AggregationGroup({ actions, chart, fields }: AggregationGroupProps) {
  // ===== LOCAL CONSTANTS ======
  const definition = getChartDefinition(chart.type)
  const activeOptions = aggregationOptions.filter((option) => {
    return definition.supportedAggregations.includes(option.value)
  })
  const activeColorOptions = groupAggregationOptions.filter((option) => {
    return definition.supportedAggregations.includes(option.value)
  })
  const isCountForced = isCountOnly(chart.spec.data, fields)
  const showColorAggregation = hasAggregatedColor(
    chart.type,
    chart.spec.data.encoding,
  )
  // ===== RETURN ======
  return (
    <Group>
      <Row label="Value function">
        <SelectControl
          disabled={isCountForced}
          label="Value aggregation"
          options={activeOptions}
          value={getEffectiveAggregation(chart.spec.data, fields)}
          onChange={(aggregation) => {
            actions.setData({ aggregation })
          }}
        />
      </Row>
      {showColorAggregation && (
        <Row label="Color function">
          <SelectControl
            label="Color aggregation"
            options={activeColorOptions}
            value={chart.spec.data.colorAggregation}
            onChange={(aggregation) => {
              actions.setData({ colorAggregation: aggregation })
            }}
          />
        </Row>
      )}
    </Group>
  )
}

export default AggregationGroup
