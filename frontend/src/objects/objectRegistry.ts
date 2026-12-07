import { ChartColumn, LayoutPanelTop } from 'lucide-react'

import { cardObject } from '@/cards/cardObject'
import { chartObject } from '@/charts/chartObject'
import { findFreePlace } from '@/workspace/chartLayout'

import type { LucideIcon } from 'lucide-react'
import type {
  CardAction,
  CardActions,
  CardFormatElement,
  CardInstance,
  CardTemplate,
} from '@/cards/types'
import type {
  ChartAction,
  ChartActions,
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

/** Changes to the content of an object; each kind applies its own. */
export type ObjectContentAction = ChartAction | CardAction

/** Actions of each kind, bound to one object. */
type ActionsOf = {
  card: CardActions
  chart: ChartActions
}

/** Elements that can be formatted, per kind of object. */
type FormatElementOf = {
  card: CardFormatElement
  chart: ChartFormatElement
}

/** Elements that can be formatted on an object; grows with each kind. */
export type ObjectFormatElement = FormatElementOf[ObjectKind]

/** The element in the format panel, on the object it belongs to. */
export type FormatTarget = {
  element: ObjectFormatElement
  objectId: string
}

/** What a drop slot hands the drag and drop on release: object and slot. */
export type ObjectDropTarget = {
  kind: ObjectKind
  objectId: string
  slot: string
}

// ===== REGISTRY ==============================================================
/** The blueprint of one kind, e.g. that of the chart for `'chart'`. */
type DefinitionOf<TKind extends ObjectKind> = ObjectDefinition<
  Extract<ObjectInstance, { kind: TKind }>,
  Extract<ObjectTemplate, { kind: TKind }>,
  Extract<ObjectContentAction, { type: `${TKind}/${string}` }>,
  ActionsOf[TKind],
  FormatElementOf[TKind]
>

/**
 * The blueprint of every kind of object; a new kind adds its entry here
 * and its instance, template, actions and format elements above.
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

/**
 * Tells content actions from other actions by their prefix, which names
 * a kind, e.g. `chart/updateData`.
 * @param action Any action with a type.
 * @returns True if the type starts with the name of a kind.
 */
export function isObjectContentAction(action: {
  type: string
}): action is ObjectContentAction {
  return Object.keys(objectDefinitions).some((kind) => {
    return action.type.startsWith(`${kind}/`)
  })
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
  return object.container.title.text ?? getDefaultTitle(object, fields)
}

/**
 * Applies a content action with the reducer of the object's kind; an
 * action of another kind leaves the object as it is.
 * @param object Object the action names.
 * @param action Change to the content of an object.
 * @returns The changed object.
 */
export function reduceObjectContent(
  object: ObjectInstance,
  action: ObjectContentAction,
): ObjectInstance {
  if (!action.type.startsWith(`${object.kind}/`)) {
    return object
  }
  const { reduce } = getObjectDefinition(object.kind)
  return reduce(object, action)
}

/**
 * Whether quick repeats of a content action count as one undo step; the
 * kind of the object decides, by default they do.
 * @param objects Objects on the canvas.
 * @param action Content action that was just applied.
 * @returns False if the kind keeps a step per change.
 */
export function groupsQuickObjectContentEdits(
  objects: ObjectInstance[],
  action: ObjectContentAction,
): boolean {
  const object = objects.find(({ id }) => id === action.objectId)
  if (!object) {
    return false
  }
  const { groupsQuickEdits } = getObjectDefinition(object.kind)
  return groupsQuickEdits?.(action) ?? true
}
