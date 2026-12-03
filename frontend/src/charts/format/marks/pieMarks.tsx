import { Donut } from 'lucide-react'

import NumberControl from '@/shared/ui/controls/NumberControl'
import Group from '@/shared/ui/groups/Group'
import Row from '@/shared/ui/rows/Row'
import { getFilledMarkGroups } from './sharedMarkGroups'

import type { MarkGroups, MarkGroupsProps } from './sharedMarkGroups'

// ===== FUNCTION ==============================================================
/**
 * Groups of pie and donut segments: fill, border and effect like every
 * filled mark; a donut adds its inner radius as shape.
 * @param props Chart, its actions and whether a color scale colors it.
 * @returns The groups by place.
 */
export function getPieMarkGroups(props: MarkGroupsProps): MarkGroups {
  const { actions, chart } = props
  const { pie } = chart.spec.appearance
  return {
    ...getFilledMarkGroups(props, 'pie', 'Segment'),
    shape:
      chart.type === 'donut' ? (
        <Group title="Shape">
          <Row>
            <NumberControl
              icon={<Donut size={14} />}
              label="Donut inner radius"
              max={60}
              min={20}
              step={2}
              unit="percent"
              value={pie.innerRadius}
              onValueChange={(innerRadius) => {
                actions.setChartAppearance('pie', 'innerRadius', innerRadius)
              }}
            />
          </Row>
        </Group>
      ) : null,
  }
}
