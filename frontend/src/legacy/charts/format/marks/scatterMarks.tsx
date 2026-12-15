import {
  ArrowDownToLine,
  ArrowUpToLine,
  Circle,
  Diamond,
  Scaling,
  Square,
  Triangle,
} from 'lucide-react'

import NumberControl from '@/legacy/shared/ui/controls/NumberControl'
import SegmentedControl from '@/legacy/shared/ui/controls/SegmentedControl'
import BorderGroup from '@/legacy/shared/ui/groups/BorderGroup'
import { createParts } from '@/legacy/shared/ui/groups/createParts'
import Group from '@/legacy/shared/ui/groups/Group'
import Row from '@/legacy/shared/ui/rows/Row'
import { getEffectGroup, getFillGroup } from './sharedMarkGroups'

import type { ScatterSymbol } from '@/legacy/charts/types'
import type { OptionItem } from '@/shared/ui/primitives/optionItem'
import type { MarkGroups, MarkGroupsProps } from './sharedMarkGroups'

// ===== CONSTANTS =============================================================
const scatterSymbolOptions = [
  { icon: Circle, label: 'Circle', value: 'circle' },
  { icon: Square, label: 'Square', value: 'rect' },
  { icon: Triangle, label: 'Triangle', value: 'triangle' },
  { icon: Diamond, label: 'Diamond', value: 'diamond' },
] satisfies OptionItem<ScatterSymbol>[]

// ===== FUNCTION ==============================================================
/**
 * Groups of scatter points: fill, border and effect like every filled
 * mark, and their shape: the symbol, then one size, or the smallest and
 * largest size while a field sets the size.
 * @param props Chart, its actions and whether a color scale colors it.
 * @returns The groups by place.
 */
export function getScatterMarkGroups({
  actions,
  chart,
  isScaled,
}: MarkGroupsProps): MarkGroups {
  const { scatter } = chart.spec.appearance
  const sizeField = chart.spec.data.encoding.size
  const part = createParts({
    label: 'Point',
    value: scatter,
    onChange: (value) => actions.setAppearance('scatter', value),
  })
  const sizeRange = createParts(part('sizeRange'))
  return {
    effect: getEffectGroup(part('effect')),
    fill: getFillGroup(part('fill'), isScaled),
    shape: (
      <Group title="Shape">
        <Row>
          <SegmentedControl
            iconOnly
            label="Scatter symbol"
            options={scatterSymbolOptions}
            value={scatter.symbol}
            onValueChange={part('symbol').onChange}
          />
          {sizeField ? null : (
            <NumberControl
              icon={<Scaling size={14} />}
              label="Point size"
              max={28}
              min={4}
              unit="px"
              value={scatter.pointSize}
              onValueChange={part('pointSize').onChange}
            />
          )}
        </Row>
        {sizeField ? (
          <Row>
            <NumberControl
              icon={<ArrowDownToLine size={14} />}
              label="Smallest point size"
              max={scatter.sizeRange.max}
              min={2}
              unit="px"
              value={scatter.sizeRange.min}
              onValueChange={sizeRange('min').onChange}
            />
            <NumberControl
              icon={<ArrowUpToLine size={14} />}
              label="Largest point size"
              max={60}
              min={scatter.sizeRange.min}
              unit="px"
              value={scatter.sizeRange.max}
              onValueChange={sizeRange('max').onChange}
            />
          </Row>
        ) : null}
      </Group>
    ),
    stroke: <BorderGroup {...part('border')} />,
  }
}
