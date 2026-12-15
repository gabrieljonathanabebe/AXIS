import {
  ChartLine,
  ChartSpline,
  CircleDot,
  CircleDotDashed,
} from 'lucide-react'

import SegmentedControl from '@/legacy/shared/ui/controls/SegmentedControl'
import { createParts } from '@/legacy/shared/ui/groups/createParts'
import Group from '@/legacy/shared/ui/groups/Group'
import StrokeGroup from '@/legacy/shared/ui/groups/StrokeGroup'
import Row from '@/legacy/shared/ui/rows/Row'
import {
  getEffectGroup,
  getFillGroup,
  SCALED_MARK_PAINT_OPTIONS,
} from './sharedMarkGroups'

import type { LinePoints } from '@/legacy/charts/types'
import type { PaintOptions } from '@/legacy/shared/paint'
import type { OptionItem } from '@/shared/ui/primitives/optionItem'
import type { MarkGroups, MarkGroupsProps } from './sharedMarkGroups'

// ===== TYPES =================================================================
/** Course of a line between its points: straight or a smooth curve. */
type LineCurve = 'smooth' | 'straight'

// ===== CONSTANTS =============================================================
/** Line of a line chart: solid or a fade of the data color, no radial. */
const LINE_PAINT_OPTIONS: PaintOptions = {
  colors: 'data',
  types: ['solid', 'linear'],
}

const lineCurveOptions = [
  { icon: ChartLine, label: 'Straight', value: 'straight' },
  { icon: ChartSpline, label: 'Smooth', value: 'smooth' },
] satisfies OptionItem<LineCurve>[]

const linePointsOptions = [
  { icon: CircleDotDashed, label: 'Auto', value: 'auto' },
  { icon: CircleDot, label: 'Always', value: 'on' },
] satisfies OptionItem<LinePoints>[]

// ===== FUNCTION ==============================================================
/**
 * Groups of a line: the line in the place of the stroke, its effect, the
 * area below it as fill, its points and its curve as shape.
 * @param props Chart, its actions and whether a color scale colors it.
 * @returns The groups by place.
 */
export function getLineMarkGroups({
  actions,
  chart,
  isScaled,
}: MarkGroupsProps): MarkGroups {
  const { line } = chart.spec.appearance
  const part = createParts({
    label: 'Line',
    value: line,
    onChange: (value) => actions.setAppearance('line', value),
  })
  return {
    effect: getEffectGroup(part('effect')),
    fill: getFillGroup({ ...part('area'), label: 'Area' }, isScaled, {
      title: 'Area',
      visibility: {
        visible: line.areaFill,
        onChange: part('areaFill').onChange,
      },
    }),
    points: (
      <Group
        title="Points"
        visibility={{
          visible: line.points !== 'off',
          onChange: (visible) => {
            part('points').onChange(visible ? 'auto' : 'off')
          },
        }}
      >
        <Row>
          <SegmentedControl
            label="Line points"
            options={linePointsOptions}
            value={line.points}
            onValueChange={part('points').onChange}
          />
        </Row>
      </Group>
    ),
    shape: (
      <Group title="Shape">
        <Row>
          <SegmentedControl
            label="Line curve"
            options={lineCurveOptions}
            value={line.smooth ? 'smooth' : 'straight'}
            onValueChange={(curve) => {
              part('smooth').onChange(curve === 'smooth')
            }}
          />
        </Row>
      </Group>
    ),
    stroke: (
      <StrokeGroup
        options={isScaled ? SCALED_MARK_PAINT_OPTIONS : LINE_PAINT_OPTIONS}
        title="Line"
        {...part('stroke')}
      />
    ),
  }
}
