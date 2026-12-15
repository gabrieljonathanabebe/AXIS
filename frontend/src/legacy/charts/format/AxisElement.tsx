import { createParts } from '@/legacy/shared/ui/groups/createParts'
import { getVisibility } from '@/legacy/shared/ui/groups/getVisibility'
import StrokeGroup from '@/legacy/shared/ui/groups/StrokeGroup'
import TitleGroup from '@/legacy/shared/ui/groups/TitleGroup'
import AxisLabelsGroup from './AxisLabelsGroup'

import type { DateAxis } from '@/legacy/charts/getEffectiveTimeGrain'
import type { AxisAppearance } from '@/legacy/charts/types'

type AxisElementProps = {
  axis: 'x' | 'y'
  /** Dates of the axis; only the X axis has them. */
  dateAxis?: DateAxis
  defaultTitle: string
  /** Name of the axis in the control labels, e.g. "X Axis". */
  label: string
  value: AxisAppearance
  onChange: (value: AxisAppearance) => void
}

/**
 * Groups of a chart axis in the fixed order: its title, its labels, the
 * axis line and the gridlines, each with an eye. Whether the whole axis
 * shows is the eye in the popover header.
 * @param props Axis, its dates, default title, name, appearance and
 *   handler.
 */
function AxisElement({
  axis,
  dateAxis,
  defaultTitle,
  label,
  value,
  onChange,
}: AxisElementProps) {
  const part = createParts({ label, value, onChange })
  const line = createParts(part('line'))
  const gridLines = createParts(part('gridLines'))

  return (
    <>
      <TitleGroup
        defaultTitle={defaultTitle}
        {...part('title')}
        label={`${label} title`}
        visibility={getVisibility(part('title'))}
      />
      <AxisLabelsGroup
        dateAxis={dateAxis}
        group={`${axis}AxisLabels`}
        {...part('labels')}
      />
      <StrokeGroup
        maxWidth={4}
        title="Line"
        {...line('stroke')}
        label="Axis line"
        visibility={getVisibility(part('line'))}
      />
      <StrokeGroup
        maxWidth={4}
        title="Gridlines"
        {...gridLines('stroke')}
        label="Grid"
        visibility={getVisibility(part('gridLines'))}
      />
    </>
  )
}

export default AxisElement
