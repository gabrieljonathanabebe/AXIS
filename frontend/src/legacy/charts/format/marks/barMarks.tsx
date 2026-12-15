import { SquareRoundCorner, UnfoldHorizontal } from 'lucide-react'

import NumberControl from '@/legacy/shared/ui/controls/NumberControl'
import BorderGroup from '@/legacy/shared/ui/groups/BorderGroup'
import { createParts } from '@/legacy/shared/ui/groups/createParts'
import Group from '@/legacy/shared/ui/groups/Group'
import Row from '@/legacy/shared/ui/rows/Row'
import { getEffectGroup, getFillGroup } from './sharedMarkGroups'

import type { MarkGroups, MarkGroupsProps } from './sharedMarkGroups'

// ===== FUNCTION ==============================================================
/**
 * Groups of bars: fill, border and effect like every filled mark, and
 * their shape with width and corner radius.
 * @param props Chart, its actions and whether a color scale colors it.
 * @returns The groups by place.
 */
export function getBarMarkGroups({
  actions,
  chart,
  isScaled,
}: MarkGroupsProps): MarkGroups {
  const { bar } = chart.spec.appearance
  const part = createParts({
    label: 'Bar',
    value: bar,
    onChange: (value) => actions.setAppearance('bar', value),
  })
  return {
    effect: getEffectGroup(part('effect')),
    fill: getFillGroup(part('fill'), isScaled),
    shape: (
      <Group title="Shape">
        <Row>
          <NumberControl
            icon={<UnfoldHorizontal size={14} />}
            label="Bar width"
            max={64}
            min={8}
            step={2}
            unit="px"
            value={bar.barWidth}
            onValueChange={part('barWidth').onChange}
          />
          <NumberControl
            icon={<SquareRoundCorner size={14} />}
            label="Corner radius"
            max={24}
            min={0}
            unit="px"
            value={bar.borderRadius}
            onValueChange={part('borderRadius').onChange}
          />
        </Row>
      </Group>
    ),
    stroke: <BorderGroup {...part('border')} />,
  }
}
