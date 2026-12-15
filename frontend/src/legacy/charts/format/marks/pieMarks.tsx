import { Donut } from 'lucide-react'

import NumberControl from '@/legacy/shared/ui/controls/NumberControl'
import BorderGroup from '@/legacy/shared/ui/groups/BorderGroup'
import { createParts } from '@/legacy/shared/ui/groups/createParts'
import Group from '@/legacy/shared/ui/groups/Group'
import Row from '@/legacy/shared/ui/rows/Row'
import { getEffectGroup, getFillGroup } from './sharedMarkGroups'

import type { MarkGroups, MarkGroupsProps } from './sharedMarkGroups'

// ===== FUNCTION ==============================================================
/**
 * Groups of pie and donut segments: fill, border and effect like every
 * filled mark; a donut adds its inner radius as shape.
 * @param props Chart, its actions and whether a color scale colors it.
 * @returns The groups by place.
 */
export function getPieMarkGroups({
  actions,
  chart,
  isScaled,
}: MarkGroupsProps): MarkGroups {
  const { pie } = chart.spec.appearance
  const part = createParts({
    label: 'Segment',
    value: pie,
    onChange: (value) => actions.setAppearance('pie', value),
  })
  return {
    effect: getEffectGroup(part('effect')),
    fill: getFillGroup(part('fill'), isScaled),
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
              onValueChange={part('innerRadius').onChange}
            />
          </Row>
        </Group>
      ) : null,
    stroke: <BorderGroup {...part('border')} />,
  }
}
