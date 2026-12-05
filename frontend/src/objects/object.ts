import { createColorValue } from '@/shared/colorValue'

import type { LucideIcon } from 'lucide-react'
import type { ResolvedStyle } from '@/dashboardStyle/types'
import type { DataField } from '@/datasets/types'
import type { Layout } from '@/shared/layout'
import type { Position } from '@/shared/position'
import type { Surface } from '@/shared/surface'
import type { Title } from '@/shared/title'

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
 * position, layout, then shape, background, border and effects.
 */
export type ObjectContainer = Surface & {
  layout: ObjectLayout
  position: ObjectPosition
}

// ===== OBJECT ================================================================
/** Fields every object has, whatever its content. */
export type ObjectBase = {
  id: string
  container: ObjectContainer
  /** Title above the content; charts and cards share it. */
  title: Title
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

/** Title of the object, above its content. */
export type TitleFormatElement = 'title'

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
 * Creates the container every new object starts with: its place on the
 * grid, background, border and effects from the material of the style,
 * radius and padding fixed.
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
  }
}

// ===== BASE ACTIONS ==========================================================
/** Changes to what every object has, whatever its kind: container and title. */
export type ObjectBaseAction =
  | {
      type: 'object/updateContainer'
      objectId: string
      patch: Partial<ObjectContainer>
    }
  | {
      type: 'object/updateTitle'
      objectId: string
      patch: Partial<Title>
    }

/**
 * Applies a change to the container or title of an object; the same for
 * every kind.
 * @param object Object to change.
 * @param action Change of its container, e.g. after a drag, or its title.
 * @returns The changed object.
 */
export function reduceObjectBase<TObject extends ObjectBase>(
  object: TObject,
  action: ObjectBaseAction,
): TObject {
  switch (action.type) {
    case 'object/updateContainer':
      return { ...object, container: { ...object.container, ...action.patch } }
    case 'object/updateTitle':
      return { ...object, title: { ...object.title, ...action.patch } }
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
 * What a kind of object provides, so the rest of the app never asks for
 * its kind: sizes, picker options, how to create and restyle one, its
 * default title and how it applies its content actions.
 */
export type ObjectDefinition<
  TObject extends ObjectBase & { kind: string },
  TTemplate,
  TAction extends ObjectContentActionBase,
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
  /** Applies a content action of the kind; others leave the object. */
  reduce: (object: TObject, action: TAction) => TObject
  /**
   * Whether quick repeats of an action count as one undo step; without
   * it, every `update…` action with the same keys does.
   */
  groupsQuickEdits?: (action: TAction) => boolean
}
