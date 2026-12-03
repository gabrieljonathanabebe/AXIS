import { SquareRoundCorner, UnfoldHorizontal } from 'lucide-react'

import NumberControl from '@/shared/ui/controls/NumberControl'
import Group from '@/shared/ui/groups/Group'
import Row from '@/shared/ui/rows/Row'
import { getFilledMarkGroups } from './sharedMarkGroups'

import type { MarkGroups, MarkGroupsProps } from './sharedMarkGroups'

// ===== FUNCTION ==============================================================
/**
 * Groups of bars: fill, border and effect like every filled mark, and
 * their shape with width and corner radius.
 * @param props Chart, its actions and whether a color scale colors it.
 * @returns The groups by place.
 */
export function getBarMarkGroups(props: MarkGroupsProps): MarkGroups {
  const { actions, chart } = props
  const { bar } = chart.spec.appearance
  return {
    ...getFilledMarkGroups(props, 'bar', 'Bar'),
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
            onValueChange={(barWidth) => {
              actions.setChartAppearance('bar', 'barWidth', barWidth)
            }}
          />
          <NumberControl
            icon={<SquareRoundCorner size={14} />}
            label="Corner radius"
            max={24}
            min={0}
            unit="px"
            value={bar.borderRadius}
            onValueChange={(borderRadius) => {
              actions.setChartAppearance('bar', 'borderRadius', borderRadius)
            }}
          />
        </Row>
      </Group>
    ),
  }
}
