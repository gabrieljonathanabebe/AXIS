import { createColorValue } from '@/legacy/shared/colorValue'

import type { LucideIcon } from 'lucide-react'
import type { ComponentType, ReactNode } from 'react'
import type { ResolvedStyle } from '@/legacy/dashboardStyle/types'
import type { DataField, Dataset } from '@/legacy/datasets/types'
import type { DataSelection } from '@/legacy/queries/selection/types'
import type { Layout } from '@/legacy/shared/layout'
import type { Position } from '@/legacy/shared/position'
import type { Surface } from '@/legacy/shared/surface'
import type { Title } from '@/legacy/shared/title'
import type { FormatVisibility } from '@/legacy/shared/ui/groups/Group'
import type { CanvasActions } from '@/legacy/workspace/types'

// ===== CONTAINER =============================================================
/** Where an object sits on the canvas grid, in grid cells. */
export type ObjectPosition = Pick<Position, 'x' | 'y'>

/** Width and height of an object, in grid cells. */
export type ObjectSize = Pick<Layout, 'height' | 'width'>

/** Size in grid cells and the padding around the content in pixels. */
type ObjectLayout = Pick<Layout, 'height' | 'padding' | 'width'>

/**
 * Where an object sits and how large it is: its container without
 * surface and padding, all a drag or a free spot needs.
 */
export type ObjectPlace = {
  layout: ObjectSize
  position: ObjectPosition
}

/**
 * The box around an object's content, one part per group of its panel:
 * title, position, layout, then shape, background, border and effects.
 */
export type ObjectContainer = Surface & {
  layout: ObjectLayout
  position: ObjectPosition
  /** Title above the content; part of the container for every kind. */
  title: Title
}

// ===== OBJECT ================================================================
/** Fields every object has, whatever its content. */
export type ObjectBase = {
  id: string
  container: ObjectContainer
}

// ===== ELEMENTS ==============================================================
/** Bounds of an element inside its object, in pixels. */
export type ElementRect = {
  height: number
  width: number
  x: number
  y: number
}

// ===== FORMAT ================================================================
/** The object as a whole, its container; chosen by a click on free space. */
export type ContainerFormatElement = 'container'

/**
 * Title of the object, above its content; the panel shows it as the
 * first group of the container.
 */
export type TitleFormatElement = 'title'

/** The element under the pointer and its bounds in the frame. */
export type ObjectFormatHint<TElement> = {
  element: TElement
  rect: ElementRect
}

/**
 * Lets the content report the element under the pointer, or null when the
 * pointer leaves it; each kind reports only its own elements.
 */
export type ShowFormatHint<TElement> = (
  hint: ObjectFormatHint<TElement> | null,
) => void

/** Parts of the element in focus and their bounds in the frame. */
export type ObjectFormatFocus<TElement> = {
  element: TElement
  rects: ElementRect[]
}

/** Lets the content report the parts of the element in focus. */
export type ShowFormatFocus<TElement> = (
  focus: ObjectFormatFocus<TElement>,
) => void

// ===== DEFAULTS ==============================================================
/**
 * Creates the title every new object starts with; it shows the default
 * title and its color comes from the style.
 * @param style Current dashboard style.
 * @returns Visible title without its own text.
 */
export function createDefaultTitle(style: ResolvedStyle): Title {
  return {
    text: null,
    textStyle: {
      color: createColorValue(style.colors.text),
      fontSize: 14,
      fontStyle: 'normal',
      fontWeight: 'medium',
      textAlign: 'start',
    },
    visible: true,
  }
}

/**
 * Creates the container every new object starts with: the default title,
 * its place on the grid, background, border and effects from the material
 * of the style, radius and padding fixed.
 * @param style Current dashboard style.
 * @param place Position and size on the grid, in grid cells.
 * @returns Container of a new object.
 */
export function createDefaultContainer(
  style: ResolvedStyle,
  place: ObjectPlace,
): ObjectContainer {
  return {
    ...style.container,
    layout: { ...place.layout, padding: 4 },
    position: place.position,
    shape: { borderRadius: 24 },
    title: createDefaultTitle(style),
  }
}

// ===== BASE ACTIONS ==========================================================
/** Changes to what every object has, whatever its kind: its container. */
export type ObjectBaseAction = {
  type: 'object/updateContainer'
  objectId: string
  patch: Partial<ObjectContainer>
}

/**
 * Applies a change to the container of an object, the title included;
 * the same for every kind.
 * @param object Object to change.
 * @param action Change of its container, e.g. after a drag or of its title.
 * @returns The changed object.
 */
export function reduceObjectBase<TObject extends ObjectBase>(
  object: TObject,
  action: ObjectBaseAction,
): TObject {
  return { ...object, container: { ...object.container, ...action.patch } }
}

/**
 * What every object changes on itself, bound to one object; its kind adds
 * the actions of its content, e.g. `setAppearance` of a chart.
 */
export type ObjectActions = {
  updateContainer: (patch: Partial<ObjectContainer>) => void
}

/**
 * Binds the actions every object has to one object; frame, title, grid
 * and format panel change the container only through them.
 * @param objectId Object the actions change.
 * @param dispatch Sends the action, e.g. to the workspace.
 * @returns The actions of the object, e.g. for a new place after a drag.
 */
export function createObjectActions(
  objectId: string,
  dispatch: (action: ObjectBaseAction) => void,
): ObjectActions {
  return {
    updateContainer: (patch) => {
      dispatch({ type: 'object/updateContainer', objectId, patch })
    },
  }
}

// ===== CONTENT ACTIONS =======================================================
/**
 * A change to the content of one object. Its type starts with the kind,
 * e.g. `chart/updateData`, and it names the object it changes.
 */
type ObjectContentActionBase = {
  type: `${string}/${string}`
  objectId: string
}

/**
 * Sends an action on one object, to its container or its content; the
 * actions of a kind change their object through it.
 */
export type ObjectDispatch<TAction> = (
  action: TAction | ObjectBaseAction,
) => void

/**
 * Merges a patch into one part of an object's spec, e.g. the data of a
 * card; every kind's reducer uses it for its `update…` actions.
 * @param object Object to change.
 * @param part Key of the spec part, e.g. `'appearance'`.
 * @param patch Values that change; all others stay.
 * @returns The object with the changed part.
 */
export function updateSpecPart<
  TPart extends string,
  TObject extends { spec: Record<TPart, object> },
>(
  object: TObject,
  part: TPart,
  patch: Partial<TObject['spec'][TPart]>,
): TObject {
  return {
    ...object,
    spec: { ...object.spec, [part]: { ...object.spec[part], ...patch } },
  }
}

// ===== DROP ==================================================================
/**
 * One drop slot over an object while a field is dragged, e.g. the x
 * encoding of a chart or the value of a card.
 */
export type ObjectDropSlot = {
  /** Key of the slot within its object, e.g. `x` or `value`. */
  key: string
  label: string
  /** Name of the field the slot holds now; a drop replaces it. */
  currentFieldName: string | null
  /** How well the dragged field fits; without it, it fits. */
  fit?: 'recommended' | 'supported' | 'invalid'
}

// ===== KIND ==================================================================
/** Section of the Build panel picker that a kind of object belongs to. */
export type ObjectGroup = 'charts' | 'cards'

/** One entry in the picker of the Build panel. */
export type ObjectPickerOption<TTemplate> = {
  addLabel: string
  icon: LucideIcon
  label: string
  template: TTemplate
}

/**
 * What the grid hands the content of every object; the title is drawn
 * by the grid for all kinds.
 */
export type ObjectContentProps<TObject, TFormatElement> = {
  actions: CanvasActions
  dataset: Dataset
  datasetId: string | null
  /** Element in the format popover, or null when it is closed. */
  formattedElement: TFormatElement | null
  object: TObject
  selection: DataSelection | null
  style: ResolvedStyle
  onFormatFocus: ShowFormatFocus<TFormatElement>
  onFormatHint: ShowFormatHint<TFormatElement>
}

/**
 * What every part of a kind gets in a panel, e.g. the legend of a chart
 * in the format panel or its encodings in the Build panel: the object, the
 * actions of its kind, the dataset fields and the style.
 */
export type ObjectPanelProps<TObject, TActions> = {
  actions: TActions
  fields: DataField[]
  object: TObject
  style: ResolvedStyle
}

/**
 * One element of a kind in the format panel, e.g. the legend of a chart:
 * its name in the element select, its small elements, whether the object
 * has it now, the eye in the panel head and the groups it draws in the
 * panel.
 */
export type ObjectFormatElementEntry<TObject, TActions, TFormatElement> = {
  label: string
  /**
   * Small elements shown as a group of this one, e.g. the data labels of
   * the marks; a click on one opens this element and scrolls to its group.
   */
  groups?: TFormatElement[]
  /** Whether the object has the element now; without it, always. */
  isShown?: (object: TObject, fields: DataField[]) => boolean
  /** Eye in the panel head that shows or hides the whole element. */
  visibility?: (props: ObjectPanelProps<TObject, TActions>) => FormatVisibility
  render: (props: ObjectPanelProps<TObject, TActions>) => ReactNode
}

/**
 * What a kind of object provides, so the rest of the app never asks for
 * its kind: sizes, picker options, how to create and restyle one, its
 * default title, its content, its drop slots, its actions, its elements
 * in the format panel, its data in the Build panel and how it applies its
 * content actions.
 */
export type ObjectDefinition<
  TObject extends ObjectBase & { kind: string },
  TTemplate,
  TAction extends ObjectContentActionBase,
  TActions,
  TFormatElement extends string,
> = {
  defaultSize: ObjectSize
  group: ObjectGroup
  kind: TObject['kind']
  label: string
  minSize: ObjectSize
  options: ObjectPickerOption<TTemplate>[]
  create: (
    template: TTemplate,
    place: ObjectPlace,
    style: ResolvedStyle,
  ) => TObject
  /**
   * Takes the colors of a style into the content, e.g. when a style from
   * the gallery is applied; container and title are restyled for all kinds.
   */
  restyle: (object: TObject, style: ResolvedStyle) => TAction
  getDefaultTitle: (object: TObject, fields: DataField[]) => string
  /** Draws the content inside the frame, below the title. */
  Content: ComponentType<ObjectContentProps<TObject, TFormatElement>>
  /**
   * Drop slots over an object while a field is dragged, e.g. one per
   * encoding of a chart; the grid draws them for every kind.
   */
  getDropSlots: (object: TObject, field: DataField) => ObjectDropSlot[]
  /** Puts a dropped field into a slot, e.g. an encoding of a chart. */
  dropField: (objectId: string, slot: string, field: DataField) => TAction
  /**
   * Binds the actions of the kind to one object, e.g. `setAppearance` of
   * a chart; the format panel and the Build panel change it through them.
   */
  createActions: (
    objectId: string,
    dispatch: ObjectDispatch<TAction>,
    style: ResolvedStyle,
  ) => TActions
  /**
   * Elements of the kind in the format panel in reading order, e.g. the
   * marks and the axes of a chart; the container with its title comes
   * first for every kind, small elements are `groups` of these.
   */
  formatElements: Partial<
    Record<
      TFormatElement,
      ObjectFormatElementEntry<TObject, TActions, TFormatElement>
    >
  >
  /**
   * Data groups of the kind in the Build panel, e.g. the encodings and the
   * aggregation of a chart; a kind without them shows none there.
   */
  renderData?: (props: ObjectPanelProps<TObject, TActions>) => ReactNode
  /** Applies a content action of the kind; others leave the object. */
  reduce: (object: TObject, action: TAction) => TObject
  /**
   * Whether quick repeats of an action count as one undo step; without
   * it, every `update…` action with the same keys does.
   */
  groupsQuickEdits?: (action: TAction) => boolean
}
