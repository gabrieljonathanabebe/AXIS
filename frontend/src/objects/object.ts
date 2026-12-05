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
 * its kind: sizes, picker options, how to create one and its default title.
 */
export type ObjectDefinition<
  TObject extends ObjectBase & { kind: string },
  TTemplate,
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
  getDefaultTitle: (object: TObject, fields: DataField[]) => string
}
