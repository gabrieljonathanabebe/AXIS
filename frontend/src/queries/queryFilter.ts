import type {
  DateRangeFilter,
  RangeFilter,
  ValuesFilter,
} from '@/shared/api/schema'

/** A filter of chart, card and table queries; several combine with AND. */
export type QueryFilter = ValuesFilter | RangeFilter | DateRangeFilter
