import BackgroundGroup from '@/legacy/shared/ui/groups/BackgroundGroup'
import BorderGroup from '@/legacy/shared/ui/groups/BorderGroup'
import { createParts } from '@/legacy/shared/ui/groups/createParts'
import EffectsGroup from '@/legacy/shared/ui/groups/EffectsGroup'
import LayoutGroup from '@/legacy/shared/ui/groups/LayoutGroup'
import PositionGroup from '@/legacy/shared/ui/groups/PositionGroup'
import ShapeGroup from '@/legacy/shared/ui/groups/ShapeGroup'
import TextStyleGroup from '@/legacy/shared/ui/groups/TextStyleGroup'

import type { LegendAppearance } from '@/legacy/charts/types'

// ===== TYPES =================================================================
type LegendElementProps = {
  value: LegendAppearance
  onChange: (value: LegendAppearance) => void
}

// ===== COMPONENT =============================================================
/**
 * Groups of the chart legend in the fixed order: where it sits, the gap
 * between its entries, its corners, how its text looks, then its
 * background, border and effects. A click on an entry hides or shows its
 * marks. Whether it shows is the eye in the popover header.
 * @param props Appearance and handler.
 */
function LegendElement({ value, onChange }: LegendElementProps) {
  const part = createParts({ label: 'Legend', value, onChange })

  return (
    <>
      <PositionGroup {...part('position')} />
      <LayoutGroup bounds={{ gap: { max: 40 } }} {...part('layout')} />
      <ShapeGroup {...part('shape')} />
      <TextStyleGroup {...part('textStyle')} label="Legend text" />
      <BackgroundGroup {...part('background')} />
      <BorderGroup {...part('border')} />
      <EffectsGroup {...part('effects')} />
    </>
  )
}

export default LegendElement
