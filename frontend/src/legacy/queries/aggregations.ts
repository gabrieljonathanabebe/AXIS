import {
  ArrowDownToLine,
  ArrowUpToLine,
  Ban,
  createLucideIcon,
  Hash,
  Sigma,
} from 'lucide-react'

import type { IconNode, LucideIcon } from 'lucide-react'
import type { OptionItem } from '@/shared/ui/primitives/optionItem'
import type { Aggregation, GroupAggregation } from './types'

// ===== ICONS =================================================================
/** Letter x, the variable that the mean and median icons mark. */
const variableGlyph: IconNode[number] = [
  'path',
  { d: 'M7 10l10 10M17 10 7 20', key: 'variable' },
]

/** x̄, the symbol of the mean. */
const XBar = createLucideIcon('x-bar', [
  variableGlyph,
  ['path', { d: 'M7 5h10', key: 'bar' }],
])

/** x̃, the symbol of the median. */
const XTilde = createLucideIcon('x-tilde', [
  variableGlyph,
  ['path', { d: 'M7 6c1.5-1.5 3.5-1.5 5 0s3.5 1.5 5 0', key: 'tilde' }],
])

// ===== CONSTANTS =============================================================
/** Display name of each aggregation, shared by selects and titles. */
const AGGREGATION_LABELS: Record<Aggregation, string> = {
  count: 'Count',
  max: 'Max',
  mean: 'Mean',
  median: 'Median',
  min: 'Min',
  none: 'None',
  sum: 'Sum',
}

/** Aggregations that combine a group, in the order selects list them. */
export const GROUP_AGGREGATIONS: GroupAggregation[] = [
  'sum',
  'mean',
  'median',
  'min',
  'max',
  'count',
]

/** Icon of each aggregation, e.g. Σ for the sum, shown next to its name. */
const AGGREGATION_ICONS: Record<Aggregation, LucideIcon> = {
  count: Hash,
  max: ArrowUpToLine,
  mean: XBar,
  median: XTilde,
  min: ArrowDownToLine,
  none: Ban,
  sum: Sigma,
}

// ===== FUNCTIONS =============================================================
/**
 * Turns aggregations into select options with their icons and names.
 * @param aggregations Aggregations to offer, in display order.
 * @returns One option per aggregation.
 */
export function getAggregationOptions<TAggregation extends Aggregation>(
  aggregations: TAggregation[],
): OptionItem<TAggregation>[] {
  return aggregations.map((value) => ({
    icon: AGGREGATION_ICONS[value],
    label: AGGREGATION_LABELS[value],
    value,
  }))
}

/**
 * Names an aggregated value after its aggregation and field.
 * @param field Field the value comes from.
 * @param aggregation Aggregation that is actually applied.
 * @returns E.g. "Sum of profit"; unaggregated values keep the field name.
 */
export function getAggregatedLabel(
  field: string,
  aggregation: Aggregation,
): string {
  return aggregation === 'none'
    ? field
    : `${AGGREGATION_LABELS[aggregation]} of ${field}`
}
