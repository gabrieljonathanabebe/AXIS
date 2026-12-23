import {
  ArrowDownAZ,
  ArrowDownWideNarrow,
  ArrowDownZA,
  ArrowUpNarrowWide,
} from 'lucide-react'

import type { SortDirection } from '@/shared/api/schema'
import type { GroupForm } from '@/shared/ui/form/Group'
import type { OptionItem } from '@/shared/ui/primitives/optionItem'

// ===== TYPES =================================================================
/** Order of the categories: by their value or by their name. */
export type ChartSort = {
  by: 'value' | 'category'
  direction: SortDirection
}

/** Keeps the categories with the largest or smallest values. */
export type ChartLimit = {
  from: 'top' | 'bottom'
  count: number
}

/** What the order form reads: the limit that applies now, if any. */
type OrderContext = {
  setup: { data: { order: { limit: ChartLimit | null } | null } }
}

// ===== CONSTANTS =============================================================
/** Sorts the sort row offers, from the largest value to Z–A. */
export const SORT_OPTIONS: OptionItem<ChartSort>[] = [
  {
    icon: ArrowDownWideNarrow,
    label: 'Largest first',
    value: { by: 'value', direction: 'desc' },
  },
  {
    icon: ArrowUpNarrowWide,
    label: 'Smallest first',
    value: { by: 'value', direction: 'asc' },
  },
  {
    icon: ArrowDownAZ,
    label: 'A–Z',
    value: { by: 'category', direction: 'asc' },
  },
  {
    icon: ArrowDownZA,
    label: 'Z–A',
    value: { by: 'category', direction: 'desc' },
  },
]

/** Limits the show row offers; any other count still shows as its own. */
const LIMIT_PRESETS: ChartLimit[] = [
  { from: 'top', count: 5 },
  { from: 'top', count: 10 },
  { from: 'bottom', count: 5 },
  { from: 'bottom', count: 10 },
]

// ===== HELPERS ===============================================================
/**
 * Names a limit for the show row.
 * @param limit Top or bottom and the count.
 * @returns E.g. "Top 5" or "Bottom 10".
 */
function getLimitLabel({ count, from }: ChartLimit): string {
  return `${from === 'top' ? 'Top' : 'Bottom'} ${count}`
}

// ===== FUNCTIONS =============================================================
/**
 * Keys a sort, so the select finds the active one in a loaded copy.
 * @param sort By what and in which direction.
 * @returns E.g. "value-desc".
 */
export function getSortKey({ by, direction }: ChartSort): string {
  return `${by}-${direction}`
}

/**
 * Keys a limit, so the select finds the active one in a loaded copy.
 * @param limit Top or bottom and the count; null shows all.
 * @returns E.g. "top-5", or "all" without a limit.
 */
export function getLimitKey(limit: ChartLimit | null): string {
  return limit ? `${limit.from}-${limit.count}` : 'all'
}

/**
 * Options of the show row: all, the presets and, if the chart holds another
 * count, that limit too, so the select never shows a raw value.
 * @param limit Current limit of the chart.
 * @returns Options from all over the presets to a custom limit.
 */
export function getLimitOptions(
  limit: ChartLimit | null,
): OptionItem<ChartLimit | null>[] {
  const isPreset =
    !limit ||
    LIMIT_PRESETS.some((preset) => {
      return preset.from === limit.from && preset.count === limit.count
    })
  const limits = isPreset || !limit ? LIMIT_PRESETS : [...LIMIT_PRESETS, limit]
  return [
    { label: 'All', value: null },
    ...limits.map((item) => ({ label: getLimitLabel(item), value: item })),
  ]
}

// ===== FORM ==================================================================
/** Edits the order of the categories: the sort and how many to show. */
export const ORDER_GROUP_FORM: GroupForm<
  { sort: ChartSort; limit: ChartLimit | null },
  OrderContext
> = {
  controls: {
    sort: {
      getKey: getSortKey,
      kind: 'select',
      label: 'Sort',
      options: SORT_OPTIONS,
    },
    limit: {
      getKey: getLimitKey,
      kind: 'select',
      label: 'Show',
      options: (context) => {
        return getLimitOptions(context.setup.data.order?.limit ?? null)
      },
    },
  },
  rows: [['sort', 'limit']],
}
