import {
  ArrowDownToLine,
  ArrowUpToLine,
  createLucideIcon,
  Hash,
  Sigma,
} from 'lucide-react'

import type { IconNode, LucideIcon } from 'lucide-react'
import type { DataField } from '@/datasets/types'
import type { GroupAggregation } from '@/shared/api/schema'
import type { ControlForm } from '@/shared/ui/form/Control'
import type { OptionItem } from '@/shared/ui/primitives/optionItem'

// ===== TYPES =================================================================
/**
 * How the values of a group are combined, e.g. the sum of profit per
 * country; single points are a data mode, not an aggregation.
 */
export type Aggregation = GroupAggregation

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
  sum: 'Sum',
}

/** Every aggregation, in the order selects list them. */
export const AGGREGATIONS: Aggregation[] = [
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
  sum: Sigma,
}

// ===== FUNCTIONS =============================================================
/**
 * Turns aggregations into select options with their icons and names.
 * @param aggregations Aggregations to offer, in display order.
 * @returns One option per aggregation.
 */
export function getAggregationOptions(
  aggregations: Aggregation[],
): OptionItem<Aggregation>[] {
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
 * @returns E.g. "Sum of profit".
 */
export function getAggregatedLabel(
  field: string,
  aggregation: Aggregation,
): string {
  return `${AGGREGATION_LABELS[aggregation]} of ${field}`
}

/**
 * Lists the aggregations a field allows: only measures can be summed or
 * averaged; any other field, and no field at all, is counted.
 * @param field Field whose values are combined, or undefined without one.
 * @returns All aggregations for a measure, otherwise only the count.
 */
export function getAggregations(field: DataField | undefined): Aggregation[] {
  return field?.semantic_role === 'measure' ? AGGREGATIONS : ['count']
}

// ===== FORM ==================================================================
/** What the aggregation control reads: the aggregations its field allows. */
type AggregationContext = { setup: { data: { aggregations: Aggregation[] } } }

/** Edits the aggregation of a value; offers only what its field allows. */
export const AGGREGATION_CONTROL_FORM: ControlForm<
  Aggregation,
  AggregationContext
> = {
  kind: 'select',
  label: 'Aggregation',
  options: (context) => getAggregationOptions(context.setup.data.aggregations),
}

/** Edits the aggregation of a measure, which allows every aggregation. */
export const MEASURE_AGGREGATION_CONTROL_FORM: ControlForm<Aggregation> = {
  kind: 'select',
  label: 'Aggregation',
  options: getAggregationOptions(AGGREGATIONS),
}
