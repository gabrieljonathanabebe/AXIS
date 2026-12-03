import { Mouse, PanelBottom } from 'lucide-react'

import { createParts } from '@/shared/ui/groups/createParts'
import { getVisibility } from '@/shared/ui/groups/getVisibility'
import Group from '@/shared/ui/groups/Group'
import StrokeGroup from '@/shared/ui/groups/StrokeGroup'
import TitleGroup from '@/shared/ui/groups/TitleGroup'
import Button from '@/shared/ui/primitives/Button'
import Row from '@/shared/ui/rows/Row'
import AxisLabelsGroup from './AxisLabelsGroup'
import { isZoomWayOn, toggleZoomWay } from './zoomWays'

import type { DateAxis } from '@/charts/getEffectiveTimeGrain'
import type { AxisAppearance, ChartInteractionSpec } from '@/charts/types'

type AxisElementProps = {
  axis: 'x' | 'y'
  /** Dates of the axis; only the X axis has them. */
  dateAxis?: DateAxis
  defaultTitle: string
  /** Name of the axis in the control labels, e.g. "X Axis". */
  label: string
  value: AxisAppearance
  /** Zoom of the chart; only the X axis offers it. */
  zoom?: {
    value: ChartInteractionSpec['zoom']
    onChange: (value: ChartInteractionSpec['zoom']) => void
  }
  onChange: (value: AxisAppearance) => void
}

/**
 * Groups of a chart axis in the fixed order: its title, its labels, the
 * axis line and the gridlines, each with an eye, then at the X axis the
 * zoom, which the interaction of the chart keeps. Whether the whole axis
 * shows is the eye in the popover header.
 * @param props Axis, its dates, default title, name, appearance, zoom and
 *   handler.
 */
function AxisElement({
  axis,
  dateAxis,
  defaultTitle,
  label,
  value,
  zoom,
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
      {zoom ? (
        <Group title="Zoom">
          <Row>
            <Button
              pressed={isZoomWayOn(zoom.value, 'inside')}
              size="sm"
              title="Zoom with mouse wheel or trackpad, drag to pan"
              onClick={() => zoom.onChange(toggleZoomWay(zoom.value, 'inside'))}
            >
              <Mouse size={14} />
              Scroll
            </Button>
            <Button
              pressed={isZoomWayOn(zoom.value, 'slider')}
              size="sm"
              title="Show a zoom slider below the chart"
              onClick={() => zoom.onChange(toggleZoomWay(zoom.value, 'slider'))}
            >
              <PanelBottom size={14} />
              Slider
            </Button>
          </Row>
        </Group>
      ) : null}
    </>
  )
}

export default AxisElement
