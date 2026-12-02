import type { HorizontalAlignment, Layout } from '@/shared/layout'
import type { Surface } from '@/shared/surface'
import type { TextStyle } from '@/shared/textStyle'

// ===== OBJECT ================================================================
/** Fields every dashboard object has, whatever its content. */
export type DashboardObjectBase = {
  id: string
  layout: ObjectLayout
  container: ObjectContainer
}

// ===== LAYOUT ================================================================
/** Position and size of an object on the canvas grid, in grid cells. */
export type ObjectLayout = {
  x: number
  y: number
  width: number
  height: number
}

/** Width and height of an object, in grid cells. */
export type ObjectSize = Pick<ObjectLayout, 'height' | 'width'>

// ===== CONTAINER =============================================================
/** Formatting of the container around an object's content: surface and padding. */
export type ObjectContainer = Surface & {
  layout: Pick<Layout, 'padding'>
}

/** Changes one property of a container, e.g. its border. */
export type SetContainer = <TKey extends keyof ObjectContainer>(
  key: TKey,
  value: ObjectContainer[TKey],
) => void

// ===== TITLE =================================================================
/** Title above the content of an object; charts and cards share it. */
export type ObjectTitleAppearance = {
  /** How the text stands in the title, e.g. at the start. */
  alignment: HorizontalAlignment
  text: string
  textStyle: TextStyle
  visible: boolean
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
