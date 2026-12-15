import BackgroundGroup from '@/legacy/shared/ui/groups/BackgroundGroup'
import BorderGroup from '@/legacy/shared/ui/groups/BorderGroup'
import { createParts } from '@/legacy/shared/ui/groups/createParts'
import EffectsGroup from '@/legacy/shared/ui/groups/EffectsGroup'
import Group from '@/legacy/shared/ui/groups/Group'
import LayoutGroup from '@/legacy/shared/ui/groups/LayoutGroup'
import NumberFormatGroup from '@/legacy/shared/ui/groups/NumberFormatGroup'
import ShapeGroup from '@/legacy/shared/ui/groups/ShapeGroup'
import TextStyleGroup from '@/legacy/shared/ui/groups/TextStyleGroup'

import type {
  ChartInteractionSpec,
  TooltipAppearance,
} from '@/legacy/charts/types'

type TooltipGroupProps = {
  appearance: TooltipAppearance
  onAppearanceChange: (value: TooltipAppearance) => void
  onChange: (value: ChartInteractionSpec['tooltip']) => void
  value: ChartInteractionSpec['tooltip']
}

/**
 * Group of the data tooltip in the marks with its subgroups in the fixed
 * order: its padding and the gap between its rows, its surface as CSS (no
 * gradient in the border, no grain) with its text after Shape, then the
 * number format of its values. Its eye turns the tooltip on or off; what
 * triggers it comes from the chart type (`tooltipTrigger`).
 */
function TooltipGroup({
  appearance,
  onAppearanceChange,
  onChange,
  value,
}: TooltipGroupProps) {
  const part = createParts({
    label: 'Tooltip',
    value: appearance,
    onChange: onAppearanceChange,
  })
  const interaction = createParts({ label: 'Tooltip', value, onChange })

  return (
    <Group
      group="tooltip"
      title="Tooltip"
      visibility={{
        visible: value.enabled,
        onChange: (enabled) => onChange({ ...value, enabled }),
      }}
    >
      <LayoutGroup bounds={{ gap: { max: 24 } }} {...part('layout')} />
      <ShapeGroup {...part('shape')} />
      <TextStyleGroup {...part('textStyle')} label="Tooltip text" />
      <BackgroundGroup {...part('background')} />
      <BorderGroup renderer="css" {...part('border')} />
      <EffectsGroup renderer="css" {...part('effects')} />
      <NumberFormatGroup {...interaction('numberFormat')} />
    </Group>
  )
}

export default TooltipGroup
