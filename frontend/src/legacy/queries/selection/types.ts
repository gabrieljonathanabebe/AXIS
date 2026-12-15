import type { DataValue } from '@/legacy/datasets/types'
import type { TimeGrain } from '@/legacy/shared/format/valueFormats'

/**
 * One condition of a selection: values of a category, a numeric range or a
 * date range, bounds included; the date range keeps its grain for the label.
 */
export type SelectionFilter =
  | {
      kind: 'values'
      field: string
      values: DataValue[]
    }
  | {
      kind: 'range'
      field: string
      min: number
      max: number
    }
  | {
      kind: 'date_range'
      field: string
      start: string
      end: string
      grain: TimeGrain
    }

/** What the user selected in a chart; its filters combine with AND. */
export type DataSelection = {
  sourceChartId: string
  filters: SelectionFilter[]
}
