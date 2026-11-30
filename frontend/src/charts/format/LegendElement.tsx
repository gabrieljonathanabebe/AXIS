import BackgroundGroup from '@/shared/ui/groups/BackgroundGroup'
import BorderGroup from '@/shared/ui/groups/BorderGroup'
import { createParts } from '@/shared/ui/groups/createParts'
import EffectsGroup from '@/shared/ui/groups/EffectsGroup'
import LayoutGroup from '@/shared/ui/groups/LayoutGroup'
import PositionGroup from '@/shared/ui/groups/PositionGroup'
import ShapeGroup from '@/shared/ui/groups/ShapeGroup'
import TextGroup from '@/shared/ui/groups/TextGroup'
import LegendInteractionGroup from './LegendInteractionGroup'

import type { ChartInteractionSpec, LegendAppearance } from '@/charts/types'

type LegendElementProps = {
  /** What a click on an entry does, kept by the interaction of the chart. */
  interaction: {
    value: ChartInteractionSpec['legend']
    onChange: (value: ChartInteractionSpec['legend']) => void
  }
  value: LegendAppearance
  onChange: (value: LegendAppearance) => void
}

/**
 * Groups of the chart legend in the fixed order: where it sits, the gap
 * between its entries, its corners, how its text looks, then its
 * background, border and effects, last what a click on an entry does.
 * Whether it shows is the eye in the popover header.
 * @param props Click interaction, appearance and handler.
 */
function LegendElement({ interaction, value, onChange }: LegendElementProps) {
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
      <LegendInteractionGroup {...interaction} />
    </>
  )
}

export default LegendElement
