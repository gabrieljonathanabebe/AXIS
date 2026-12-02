import { get, postJson } from '@/shared/api/client'

import type {
  FieldValues,
  TableQueryRequest,
  TableQueryResult,
} from '@/shared/api/schema'

export type { FieldValues, TableQueryResult } from '@/shared/api/schema'

/**
 * Loads one page of filtered and sorted table rows.
 * @param datasetId Dataset the table shows.
 * @param query Filters, sort and page of the table.
 * @returns The rows of the page and the row count after filtering.
 */
export function fetchTableQuery(
  datasetId: string,
  query: TableQueryRequest,
): Promise<TableQueryResult> {
  return postJson<TableQueryResult>(`/datasets/${datasetId}/table-query`, query)
}

/**
 * Loads the most frequent values of a field for the values filter.
 * @param datasetId Dataset the field belongs to.
 * @param fieldName Field whose values are listed.
 * @param search Text the values contain; empty lists all.
 * @returns At most 100 values and the count of all matching values.
 */
export function fetchFieldValues(
  datasetId: string,
  fieldName: string,
  search: string,
): Promise<FieldValues> {
  const field = encodeURIComponent(fieldName)
  return get<FieldValues>(`/datasets/${datasetId}/fields/${field}/values`, {
    search,
  })
}
