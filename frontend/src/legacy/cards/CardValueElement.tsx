import { getAggregationOptions } from '@/legacy/queries/aggregations'
import SelectControl from '@/legacy/shared/ui/controls/SelectControl'
import { createParts } from '@/legacy/shared/ui/groups/createParts'
import Group from '@/legacy/shared/ui/groups/Group'
import NumberFormatGroup from '@/legacy/shared/ui/groups/NumberFormatGroup'
import TextStyleGroup from '@/legacy/shared/ui/groups/TextStyleGroup'
import Row from '@/legacy/shared/ui/rows/Row'

import type { GroupAggregation } from '@/legacy/queries/types'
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
