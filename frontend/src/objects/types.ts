import type { CardFormatElement, CardInstance } from '@/cards/types'
import type {
  ChartFormatElement,
  ChartInstance,
  ChartType,
} from '@/charts/types'

// ===== OBJECT ================================================================
/** Everything placed on the dashboard canvas, told apart by `kind`. */
export type DashboardObject = ChartInstance | CardInstance

export type DashboardObjectKind = DashboardObject['kind']

/** What a picker option adds; the new object gets the defaults of its kind. */
export type ObjectTemplate =
  { chartType: ChartType; kind: 'chart' } | { kind: 'card' }

// ===== FORMAT ================================================================
/** Elements that can be formatted on an object; grows with each kind. */
export type ObjectFormatElement = ChartFormatElement | CardFormatElement

/** The element in the format panel, on the object it belongs to. */
export type FormatTarget = {
  element: ObjectFormatElement
  objectId: string
}
