import type { LucideIcon } from 'lucide-react'
import type { CardFormatElement, CardInstance } from '@/cards/types'
import type {
  ChartFormatElement,
  ChartInstance,
  ChartType,
} from '@/charts/types'
import type { ResolvedStyle } from '@/dashboardStyle/types'
import type { DataField } from '@/datasets/types'
import type { ObjectPlace, ObjectSize } from './objectBase'

// ===== OBJECT ================================================================
/** Everything placed on the dashboard canvas, told apart by `kind`. */
export type ObjectInstance = ChartInstance | CardInstance

export type ObjectKind = ObjectInstance['kind']

/** What a picker option adds; the new object gets the defaults of its kind. */
export type ObjectTemplate =
  { chartType: ChartType; kind: 'chart' } | { kind: 'card' }

/** The object of one kind, e.g. a chart for `'chart'`. */
type InstanceOf<TKind extends ObjectKind> = Extract<
  ObjectInstance,
  { kind: TKind }
>

/** The template that adds an object of one kind. */
type TemplateOf<TKind extends ObjectKind> = Extract<
  ObjectTemplate,
  { kind: TKind }
>

// ===== DEFINITION ============================================================
/** Section of the Build panel picker that a kind of object belongs to. */
export type ObjectGroup = 'charts' | 'cards'

/** One entry in the picker of the Build panel. */
export type ObjectPickerOption = {
  addLabel: string
  icon: LucideIcon
  label: string
  template: ObjectTemplate
}

/**
 * Blueprint of a kind of object: what the canvas, the picker and the
 * panels know about it without asking for its kind.
 */
export type ObjectDefinition<TKind extends ObjectKind = ObjectKind> = {
  defaultSize: ObjectSize
  group: ObjectGroup
  kind: TKind
  label: string
  minSize: ObjectSize
  options: ObjectPickerOption[]
  create: (
    template: TemplateOf<TKind>,
    place: ObjectPlace,
    style: ResolvedStyle,
  ) => InstanceOf<TKind>
  getDefaultTitle: (object: InstanceOf<TKind>, fields: DataField[]) => string
}

// ===== FORMAT ================================================================
/** Elements that can be formatted on an object; grows with each kind. */
export type ObjectFormatElement = ChartFormatElement | CardFormatElement

/** The element in the format panel, on the object it belongs to. */
export type FormatTarget = {
  element: ObjectFormatElement
  objectId: string
}
