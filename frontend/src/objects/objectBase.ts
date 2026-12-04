import type { Layout } from '@/shared/layout'
import type { Position } from '@/shared/position'
import type { Surface } from '@/shared/surface'
import type { Title } from '@/shared/title'

// ===== OBJECT ================================================================
/** Fields every object has, whatever its content. */
export type ObjectBase = {
  id: string
  container: ObjectContainer
  /** Title above the content; charts and cards share it. */
  title: Title
}

// ===== CONTAINER =============================================================
/** Where an object sits on the canvas grid, in grid cells. */
export type ObjectPosition = Pick<Position, 'x' | 'y'>

/** Width and height of an object, in grid cells. */
export type ObjectSize = Pick<Layout, 'height' | 'width'>

/** Size in grid cells and the padding around the content in pixels. */
export type ObjectLayout = Pick<Layout, 'height' | 'padding' | 'width'>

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
