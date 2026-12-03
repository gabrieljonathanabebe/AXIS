import {
  ArrowDownToLine,
  ArrowUpToLine,
  Circle,
  Diamond,
  Scaling,
  Square,
  Triangle,
} from 'lucide-react'

import NumberControl from '@/shared/ui/controls/NumberControl'
import SegmentedControl from '@/shared/ui/controls/SegmentedControl'
import Group from '@/shared/ui/groups/Group'
import Row from '@/shared/ui/rows/Row'
import { getFilledMarkGroups } from './sharedMarkGroups'

import type { ScatterSymbol } from '@/charts/types'
import type { OptionItem } from '@/shared/optionItem'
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
export function getScatterMarkGroups(props: MarkGroupsProps): MarkGroups {
  const { actions, chart } = props
  const { scatter } = chart.spec.appearance
  const sizeField = chart.spec.data.encoding.size
  return {
    ...getFilledMarkGroups(props, 'scatter', 'Point'),
    shape: (
      <Group title="Shape">
        <Row>
          <SegmentedControl
            iconOnly
            label="Scatter symbol"
            options={scatterSymbolOptions}
            value={scatter.symbol}
            onValueChange={(symbol) => {
              actions.setChartAppearance('scatter', 'symbol', symbol)
            }}
          />
          {sizeField ? null : (
            <NumberControl
              icon={<Scaling size={14} />}
              label="Point size"
              max={28}
              min={4}
              unit="px"
              value={scatter.pointSize}
              onValueChange={(pointSize) => {
                actions.setChartAppearance('scatter', 'pointSize', pointSize)
              }}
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
              onValueChange={(min) => {
                actions.setChartAppearance('scatter', 'sizeRange', {
                  ...scatter.sizeRange,
                  min,
                })
              }}
            />
            <NumberControl
              icon={<ArrowUpToLine size={14} />}
              label="Largest point size"
              max={60}
              min={scatter.sizeRange.min}
              unit="px"
              value={scatter.sizeRange.max}
              onValueChange={(max) => {
                actions.setChartAppearance('scatter', 'sizeRange', {
                  ...scatter.sizeRange,
                  max,
                })
              }}
            />
          </Row>
        ) : null}
      </Group>
    ),
  }
}
