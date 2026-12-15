import { createParts } from '@/legacy/shared/ui/groups/createParts'
import { getVisibility } from '@/legacy/shared/ui/groups/getVisibility'
import Group from '@/legacy/shared/ui/groups/Group'
import NumberFormatGroup from '@/legacy/shared/ui/groups/NumberFormatGroup'
import PositionGroup from '@/legacy/shared/ui/groups/PositionGroup'
import TextStyleGroup from '@/legacy/shared/ui/groups/TextStyleGroup'

import type {
  DataLabelPosition,
  DataLabelsAppearance,
} from '@/legacy/charts/types'
import type { OptionItem } from '@/shared/ui/primitives/optionItem'

// ===== TYPES =================================================================
type DataLabelsGroupProps = {
  isRadial?: boolean
  onChange: (value: DataLabelsAppearance) => void
  positions: OptionItem<DataLabelPosition>[]
  value: DataLabelsAppearance
}

// ===== COMPONENT =============================================================
/**
 * Group of the data labels in the marks with its subgroups: where they
 * sit, how their text looks and their number format. Its eye shows or
 * hides the labels. The chart type offers its `positions`, e.g. outside
 * and inside for pie segments; radial charts label percentages, so they
 * have no number format.
 */
function DataLabelsGroup({
  isRadial = false,
  onChange,
  positions,
  value,
}: DataLabelsGroupProps) {
  const part = createParts({ label: 'Label', value, onChange })

  return (
    <Group
      group="dataLabels"
      title="Labels"
      visibility={getVisibility({ value, onChange })}
    >
      <PositionGroup sides={positions} {...part('position')} />
      <TextStyleGroup {...part('textStyle')} />
      {!isRadial ? <NumberFormatGroup {...part('numberFormat')} /> : null}
    </Group>
  )
}

export default DataLabelsGroup
