import { ArrowDownToLine, ArrowUpToLine, Scaling } from 'lucide-react'

import { CHART_SYMBOL_OPTIONS } from '@/charts/appearance/symbol'

import type { ChartSymbol } from '@/charts/appearance/symbol'
import type { ChartFormContext } from '@/charts/chartDefinition'
import type { GroupForm } from '@/shared/ui/form/Group'

// ===== TYPES =================================================================
/**
 * Shape of the points: their symbol and one size, or, while a field sets
 * the size, the smallest and the largest size, all in px.
 */
export type PointShape = {
  size: number
  sizeRange: { max: number; min: number }
  symbol: ChartSymbol
}

// ===== FORM ==================================================================
/** Edits the smallest and the largest size in one row. */
const SIZE_RANGE_GROUP_FORM: GroupForm<PointShape['sizeRange']> = {
  controls: {
    max: {
      icon: ArrowUpToLine,
      kind: 'number',
      label: 'Max size',
      max: 60,
      min: 2,
      unit: 'px',
    },
    min: {
      icon: ArrowDownToLine,
      kind: 'number',
      label: 'Min size',
      max: 60,
      min: 2,
      unit: 'px',
    },
  },
  rows: [['min', 'max']],
}

/**
 * Edits the shape of the points. One size is dimmed while a field sets
 * the size; its range shows only then.
 */
export const POINT_SHAPE_GROUP_FORM: GroupForm<PointShape, ChartFormContext> = {
  controls: {
    size: {
      enabled: (_shape, { setup }) => setup.data.fields.size === undefined,
      icon: Scaling,
      kind: 'number',
      label: 'Size',
      max: 28,
      min: 4,
      unit: 'px',
    },
    sizeRange: {
      form: SIZE_RANGE_GROUP_FORM,
      kind: 'group',
      when: ({ data }) => data.fields.size !== undefined,
    },
    symbol: { kind: 'select', label: 'Symbol', options: CHART_SYMBOL_OPTIONS },
  },
  rows: [['symbol', 'size'], ['sizeRange']],
}
