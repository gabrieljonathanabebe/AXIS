import type {
  DateRangeFilter,
  GroupAggregation,
  RangeFilter,
  ValuesFilter,
} from '@/shared/api/schema'

export type { GroupAggregation, SortDirection } from '@/shared/api/schema'

// ===== AGGREGATION ===========================================================
/** How the values of a group are combined; `none` keeps single rows. */
export type Aggregation = GroupAggregation | 'none'

// ===== FILTERS ===============================================================
/** A filter of chart, card and table queries; several combine with AND. */
export type QueryFilter = ValuesFilter | RangeFilter | DateRangeFilter
