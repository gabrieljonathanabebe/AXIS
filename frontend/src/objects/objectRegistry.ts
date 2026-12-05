import { ChartColumn, LayoutPanelTop } from 'lucide-react'

import { cardObject } from '@/cards/cardObject'
import { chartObject } from '@/charts/chartObject'
import { findFreePlace } from '@/workspace/chartLayout'

import type { LucideIcon } from 'lucide-react'
import type {
  CardFormatElement,
  CardInstance,
  CardTemplate,
} from '@/cards/types'
import type {
  ChartFormatElement,
  ChartInstance,
  ChartTemplate,
} from '@/charts/types'
import type { ResolvedStyle } from '@/dashboardStyle/types'
import type { DataField } from '@/datasets/types'
import type {
  ObjectDefinition,
  ObjectGroup,
  ObjectPickerOption,
} from './object'

// ===== KINDS =================================================================
/** Everything placed on the dashboard canvas, told apart by `kind`. */
export type ObjectInstance = ChartInstance | CardInstance

export type ObjectKind = ObjectInstance['kind']

/** What a picker option adds; the new object gets the defaults of its kind. */
export type ObjectTemplate = ChartTemplate | CardTemplate

/** Elements that can be formatted on an object; grows with each kind. */
export type ObjectFormatElement = ChartFormatElement | CardFormatElement

/** The element in the format panel, on the object it belongs to. */
export type FormatTarget = {
  element: ObjectFormatElement
  objectId: string
}

// ===== REGISTRY ==============================================================
/** The blueprint of one kind, e.g. that of the chart for `'chart'`. */
type DefinitionOf<TKind extends ObjectKind> = ObjectDefinition<
  Extract<ObjectInstance, { kind: TKind }>,
  Extract<ObjectTemplate, { kind: TKind }>
>

/**
 * The blueprint of every kind of object; a new kind adds its entry here
 * and its instance, template and format elements to the unions above.
 */
export const objectDefinitions: {
  [TKind in ObjectKind]: DefinitionOf<TKind>
} = {
  chart: chartObject,
  card: cardObject,
}

/** Looks up the blueprint of a kind of object. */
export function getObjectDefinition<TKind extends ObjectKind>(
  kind: TKind,
): DefinitionOf<TKind> {
  return objectDefinitions[kind]
}

// ===== PICKER ================================================================
/** Title and icon of a picker section. */
type ObjectGroupDefinition = {
  group: ObjectGroup
  icon: LucideIcon
  title: string
}

export const objectGroups: ObjectGroupDefinition[] = [
  { group: 'charts', icon: ChartColumn, title: 'Charts' },
  { group: 'cards', icon: LayoutPanelTop, title: 'Cards & Table' },
]

/**
 * Lists the picker options of one section, in registry order.
 * @param group Section of the Build panel picker.
 * @returns The options of every kind of object in that section.
 */
export function getGroupPickerOptions(
  group: ObjectGroup,
): ObjectPickerOption<ObjectTemplate>[] {
  return Object.values(objectDefinitions)
    .filter((definition) => definition.group === group)
    .flatMap((definition): ObjectPickerOption<ObjectTemplate>[] => {
      return definition.options
    })
}

// ===== OBJECTS ===============================================================
/**
 * Finds a chart among the dashboard objects.
 * @param objects Objects on the canvas.
 * @param chartId ID to look for, or null when nothing is selected.
 * @returns The chart, or null when the ID is unknown or not a chart.
 */
export function findChart(
  objects: ObjectInstance[],
  chartId: string | null,
): ChartInstance | null {
  const object = objects.find(({ id }) => id === chartId)
  return object?.kind === 'chart' ? object : null
}

/**
 * Creates the object a picker option stands for, in the first free spot.
 * @param template Kind of object and what it starts with.
 * @param objects Objects already on the canvas.
 * @param style Current dashboard style the object is created in.
 * @returns The new object with a new ID and the defaults of its kind.
 */
export function createObject(
  template: ObjectTemplate,
  objects: ObjectInstance[],
  style: ResolvedStyle,
): ObjectInstance {
  const definition = getObjectDefinition(template.kind)
  const place = findFreePlace(objects, definition.defaultSize)
  return definition.create(template, place, style)
}

/**
 * Returns the title an object shows, e.g. as its name for screen readers.
 * @param object Object whose title is shown.
 * @param fields Dataset fields, which default titles are built from.
 * @returns The own title, or the default title of its kind without one.
 */
export function getObjectTitle(
  object: ObjectInstance,
  fields: DataField[],
): string {
  const { getDefaultTitle } = getObjectDefinition(object.kind)
  return object.title.text ?? getDefaultTitle(object, fields)
}
