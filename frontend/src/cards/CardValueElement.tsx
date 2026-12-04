import { getAggregationOptions } from '@/queries/aggregations'
import SelectControl from '@/shared/ui/controls/SelectControl'
import { createParts } from '@/shared/ui/groups/createParts'
import Group from '@/shared/ui/groups/Group'
import NumberFormatGroup from '@/shared/ui/groups/NumberFormatGroup'
import TextStyleGroup from '@/shared/ui/groups/TextStyleGroup'
import Row from '@/shared/ui/rows/Row'

import type { GroupAggregation } from '@/queries/types'
import type { CardValueAppearance } from './types'

// ===== TYPES =================================================================
type CardValueElementProps = {
  aggregation: GroupAggregation
  aggregations: GroupAggregation[]
  value: CardValueAppearance
  onAggregationChange: (aggregation: GroupAggregation) => void
  onChange: (value: CardValueAppearance) => void
}

// ===== COMPONENT =============================================================
/**
 * Groups of a card's value: how it is aggregated, how it looks and its
 * number format. Only one aggregation means the field can only be counted.
 */
function CardValueElement({
  aggregation,
  aggregations,
  value,
  onAggregationChange,
  onChange,
}: CardValueElementProps) {
  const part = createParts({ label: 'Value', value, onChange })

  return (
    <>
      <Group title="Function">
        <Row>
          <SelectControl
            disabled={aggregations.length < 2}
            label="Value aggregation"
            options={getAggregationOptions(aggregations)}
            value={aggregation}
            onChange={onAggregationChange}
          />
        </Row>
      </Group>
      <TextStyleGroup
        maxFontSize={96}
        minFontSize={16}
        {...part('textStyle')}
      />
      <NumberFormatGroup {...part('numberFormat')} />
    </>
  )
}

export default CardValueElement
