import BackgroundGroup from '@/shared/ui/groups/BackgroundGroup'
import BorderGroup from '@/shared/ui/groups/BorderGroup'
import { createParts } from '@/shared/ui/groups/createParts'
import EffectsGroup from '@/shared/ui/groups/EffectsGroup'
import LayoutGroup from '@/shared/ui/groups/LayoutGroup'
import PositionGroup from '@/shared/ui/groups/PositionGroup'
import ShapeGroup from '@/shared/ui/groups/ShapeGroup'
import TextGroup from '@/shared/ui/groups/TextGroup'

import type { LegendAppearance } from '@/charts/types'

type LegendElementProps = {
  value: LegendAppearance
  onChange: (value: LegendAppearance) => void
}

/**
 * Groups of the chart legend in the fixed order: where it sits, the gap
 * between its entries, its corners, how its text looks, then its
 * background, border and effects. Whether it shows is the eye in the
 * popover header.
 */
function LegendElement({ value, onChange }: LegendElementProps) {
  const part = createParts({ label: 'Legend', value, onChange })
  const surface = createParts(part('surface'))

  return (
    <>
      <PositionGroup {...part('position')} />
      <LayoutGroup maxGap={40} {...part('layout')} />
      <ShapeGroup {...surface('borderRadius')} />
      <TextGroup {...part('textStyle')} label="Legend text" />
      <BackgroundGroup {...surface('background')} />
      <BorderGroup {...surface('border')} />
      <EffectsGroup {...surface('effects')} />
    </>
  )
}

export default LegendElement
