import BorderGroup from '@/shared/ui/groups/BorderGroup'
import { createParts } from '@/shared/ui/groups/createParts'
import { getVisibility } from '@/shared/ui/groups/getVisibility'
import LayoutGroup from '@/shared/ui/groups/LayoutGroup'
import PositionGroup from '@/shared/ui/groups/PositionGroup'
import ShapeGroup from '@/shared/ui/groups/ShapeGroup'
import StrokeGroup from '@/shared/ui/groups/StrokeGroup'
import TitleGroup from '@/shared/ui/groups/TitleGroup'
import AxisLabelsGroup from './AxisLabelsGroup'
import { createSizeBox } from './colorScaleBox'

import type { ColorScaleAppearance } from '@/charts/types'

type ContinuousColorScale = ColorScaleAppearance['continuous']

type ColorScaleElementProps = {
  defaultTitle: string
  value: ContinuousColorScale
  onChange: (value: ContinuousColorScale) => void
}

/**
 * Groups of the continuous color scale: where it sits, its size, the
 * corners and border of its bar, then title, labels and ticks with the
 * groups of an axis. Its direction follows from the position, and its
 * colors and range are part of the data color of the marks. Whether it
 * shows is the eye in the popover header.
 */
function ColorScaleElement({
  defaultTitle,
  value,
  onChange,
}: ColorScaleElementProps) {
  const part = createParts({ label: 'Color scale', value, onChange })
  const bar = createParts(part('bar'))
  const ticks = createParts(part('ticks'))

  return (
    <>
      <PositionGroup {...part('position')} />
      <LayoutGroup
        box={createSizeBox({ value, onChange })}
        label="Color scale"
      />
      <ShapeGroup {...bar('borderRadius')} />
      <BorderGroup {...bar('border')} />
      <TitleGroup
        defaultTitle={defaultTitle}
        group="colorScaleTitle"
        {...part('title')}
        label="Color scale title"
        visibility={getVisibility(part('title'))}
      />
      <AxisLabelsGroup
        group="colorScaleLabels"
        {...part('labels')}
        visibility={getVisibility(part('labels'))}
      />
      <StrokeGroup
        maxWidth={4}
        title="Ticks"
        {...ticks('stroke')}
        label="Color scale ticks"
        visibility={getVisibility(part('ticks'))}
      />
    </>
  )
}

export default ColorScaleElement
