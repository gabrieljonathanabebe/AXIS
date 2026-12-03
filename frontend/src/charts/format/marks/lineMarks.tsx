import {
  ChartLine,
  ChartSpline,
  CircleDot,
  CircleDotDashed,
} from 'lucide-react'

import SegmentedControl from '@/shared/ui/controls/SegmentedControl'
import Group from '@/shared/ui/groups/Group'
import StrokeGroup from '@/shared/ui/groups/StrokeGroup'
import PaintRow from '@/shared/ui/rows/PaintRow'
import Row from '@/shared/ui/rows/Row'
import {
  getEffectGroup,
  getFillPaintOptions,
  SCALED_MARK_PAINT_OPTIONS,
} from './sharedMarkGroups'

import type { LinePoints } from '@/charts/types'
import type { OptionItem } from '@/shared/optionItem'
import type { PaintOptions } from '@/shared/paint'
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
  return {
    stroke: (
      <StrokeGroup
        label="Line"
        options={isScaled ? SCALED_MARK_PAINT_OPTIONS : LINE_PAINT_OPTIONS}
        title="Line"
        value={line.stroke}
        onChange={(stroke) => {
          actions.setChartAppearance('line', 'stroke', stroke)
        }}
      />
    ),
    effect: getEffectGroup('Line', line.effect, (effect) => {
      actions.setChartAppearance('line', 'effect', effect)
    }),
    fill: (
      <Group
        title="Area"
        visibility={{
          visible: line.areaFill,
          onChange: (areaFill) => {
            actions.setChartAppearance('line', 'areaFill', areaFill)
          },
        }}
      >
        <PaintRow
          label="Area fill"
          options={getFillPaintOptions(isScaled)}
          value={line.area}
          onChange={(area) => {
            actions.setChartAppearance('line', 'area', area)
          }}
        />
      </Group>
    ),
    points: (
      <Group
        title="Points"
        visibility={{
          visible: line.points !== 'off',
          onChange: (visible) => {
            actions.setChartAppearance(
              'line',
              'points',
              visible ? 'auto' : 'off',
            )
          },
        }}
      >
        <Row>
          <SegmentedControl
            label="Line points"
            options={linePointsOptions}
            value={line.points}
            onValueChange={(points) => {
              actions.setChartAppearance('line', 'points', points)
            }}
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
              actions.setChartAppearance('line', 'smooth', curve === 'smooth')
            }}
          />
        </Row>
      </Group>
    ),
  }
}
