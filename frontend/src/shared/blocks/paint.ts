import type { Color } from './color'

/** One color of a gradient; the position runs from 0 to 1. */
export type GradientStop = { color: Color; position: number }

/** One color; `hex` null is the data color or that of the style. */
export type SolidPaint = { hex: string | null; kind: 'solid'; opacity: number }

/**
 * Gradient along an angle in degrees, 0 to the right and counterclockwise
 * like the rotation of axis labels.
 */
export type LinearPaint = {
  angle: number
  kind: 'linear'
  opacity: number
  stops: GradientStop[]
}

/**
 * Center and size of a radial gradient, each from 0 to 1 relative to the
 * width and height of its area, so it is an ellipse in the proportions of
 * the area; a radius of 0.5 from the center reaches the edges.
 */
export type RadialShape = {
  centerX: number
  centerY: number
  radius: number
}

/** Gradient from a center outward. */
export type RadialPaint = RadialShape & {
  kind: 'radial'
  opacity: number
  stops: GradientStop[]
}

/**
 * Color of an area or a line. The opacity is that of the whole paint, also
 * of a gradient; each stop has its own on top.
 */
export type Paint = SolidPaint | LinearPaint | RadialPaint
