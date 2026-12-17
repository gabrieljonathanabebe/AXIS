import { getColorCss, mixColors } from './color'

import type { Color } from './color'

// ===== TYPES =================================================================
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

/** Kind of a paint: one color, or a linear or radial gradient. */
export type PaintKind = Paint['kind']

// ===== CONSTANTS =============================================================
/** Angle a new gradient starts with: downward, toward the axis. */
export const DEFAULT_GRADIENT_ANGLE = -90

/** Shape a new radial gradient starts with: from the center to the edges. */
export const DEFAULT_RADIAL_SHAPE: RadialShape = {
  centerX: 0.5,
  centerY: 0.5,
  radius: 0.5,
}

/** Every kind of paint, in the order the editor offers them. */
export const PAINT_KINDS: PaintKind[] = ['solid', 'linear', 'radial']

/** Name of each kind of paint, e.g. in the field of a gradient. */
export const PAINT_KIND_LABELS = {
  linear: 'Linear',
  radial: 'Radial',
  solid: 'Solid',
} satisfies Record<PaintKind, string>

// ===== FUNCTIONS =============================================================
/**
 * Creates a solid paint of one color, e.g. for the border of a style.
 * @param color Color of the paint; its opacity becomes that of the paint.
 * @returns A solid paint.
 */
export function createSolidPaint(color: Color): SolidPaint {
  return { ...color, kind: 'solid' }
}

/**
 * Creates the stops of a gradient in one color, e.g. a surface that fades
 * from 94 % to 49 % or a glow that fades out.
 * @param hex Hex value of every stop, or null for the data color.
 * @param stops Opacity and position of each stop.
 * @returns The stops in that color.
 */
export function createColorStops(
  hex: string | null,
  stops: { opacity: number; position: number }[],
): GradientStop[] {
  return stops.map(({ opacity, position }) => ({
    color: { hex, opacity },
    position,
  }))
}

/**
 * Creates a linear gradient from left to right, e.g. to show the stops
 * of a color scale in a swatch.
 * @param stops Stops of the gradient.
 * @returns A linear paint at angle 0.
 */
export function createLinearPaint(stops: GradientStop[]): LinearPaint {
  return { angle: 0, kind: 'linear', opacity: 1, stops }
}

/**
 * Tells whether a paint uses the data color anywhere, solid or in a stop;
 * without one, e.g. under a continuous color scale, the chart cannot draw
 * it.
 * @param paint Paint of a mark.
 * @returns True when a color of the paint has no hex value of its own.
 */
export function hasDataColor(paint: Paint): boolean {
  return paint.kind === 'solid'
    ? paint.hex === null
    : paint.stops.some((stop) => stop.color.hex === null)
}

/**
 * Lays the opacity of a whole paint over one of its colors, e.g. a stop
 * at 50 % in a paint at 50 % → 25 %.
 * @param color Color of the paint.
 * @param opacity Opacity of the paint.
 * @returns The color as it shows.
 */
function fadeColor(color: Color, opacity: number): Color {
  return { hex: color.hex, opacity: color.opacity * opacity }
}

/**
 * Color that stands for a paint where no gradient can be drawn, e.g. the
 * border of a color scale.
 * @param paint Paint of a fill or stroke.
 * @returns The solid color or the color of the first stop.
 */
export function getPaintColor(paint: Paint): Color {
  return paint.kind === 'solid'
    ? { hex: paint.hex, opacity: paint.opacity }
    : fadeColor(paint.stops[0].color, paint.opacity)
}

/**
 * Switches a paint to another kind and keeps its opacity. Between linear
 * and radial the stops stay. A new gradient runs from the solid color to
 * itself until an end color is picked; the data color has no second
 * color, so it fades out instead. Back to solid keeps the first color.
 * @param paint Current paint.
 * @param kind Chosen kind.
 * @returns The paint of the new kind.
 */
export function changePaintKind(paint: Paint, kind: PaintKind): Paint {
  if (paint.kind === kind) {
    return paint
  }
  const { opacity } = paint
  if (kind === 'solid') {
    return { hex: getPaintColor(paint).hex, kind, opacity }
  }
  const stops =
    paint.kind === 'solid'
      ? createColorStops(paint.hex, [
          { opacity: 1, position: 0 },
          { opacity: paint.hex === null ? 0 : 1, position: 1 },
        ])
      : paint.stops
  return kind === 'linear'
    ? { angle: DEFAULT_GRADIENT_ANGLE, kind, opacity, stops }
    : { ...DEFAULT_RADIAL_SHAPE, kind, opacity, stops }
}

/**
 * Orders the stops of a gradient by position, since CSS and SVG draw a
 * stop that comes before the previous one at the previous position.
 * @param stops Stops in the order they were added.
 * @returns The stops from start to end.
 */
export function getSortedStops(stops: GradientStop[]): GradientStop[] {
  return [...stops].sort((first, second) => first.position - second.position)
}

/**
 * Stop a gradient would have at one place: color and opacity mixed from
 * the stops around it, e.g. for a stop added there; before the first or
 * after the last stop the nearest one.
 * @param stops Stops of the gradient.
 * @param position Place from 0 to 1.
 * @returns A new stop at that place.
 */
export function getGradientStopAt(
  stops: GradientStop[],
  position: number,
): GradientStop {
  const sortedStops = getSortedStops(stops)
  const nextIndex = sortedStops.findIndex((stop) => stop.position >= position)
  if (nextIndex <= 0) {
    const edgeStop = sortedStops.at(nextIndex === 0 ? 0 : -1) ?? stops[0]
    return { ...edgeStop, position }
  }
  const previous = sortedStops[nextIndex - 1]
  const next = sortedStops[nextIndex]
  const share =
    (position - previous.position) / (next.position - previous.position)
  return {
    color: mixColors(previous.color, next.color, share),
    position,
  }
}

/**
 * Sorts the stops by position and finds one of them again, e.g. a stop
 * just added or dragged past its neighbor, so it stays selected.
 * @param stops Stops with the placed one among them.
 * @param stop The placed stop.
 * @returns The sorted stops and the new index of the placed one.
 */
export function placeGradientStop(
  stops: GradientStop[],
  stop: GradientStop,
): { index: number; stops: GradientStop[] } {
  const sortedStops = getSortedStops(stops)
  return { index: sortedStops.indexOf(stop), stops: sortedStops }
}

/**
 * Place of the stop the plus adds: halfway between the selected stop and
 * the next one, or the one before when the selected stop is the last;
 * rounded to whole percent, e.g. 50 % and 80 % → 65 %.
 * @param stops Stops sorted by position.
 * @param selectedIndex Index of the selected stop.
 * @returns Position of the new stop.
 */
export function getAddedStopPosition(
  stops: GradientStop[],
  selectedIndex: number,
): number {
  const selected = stops[selectedIndex]
  const neighbor = stops.at(selectedIndex + 1) ?? stops[selectedIndex - 1]
  return Math.round(((selected.position + neighbor.position) / 2) * 100) / 100
}

/**
 * Turns the stops of a gradient into a CSS color stop list, e.g. for the
 * bar that edits them.
 * @param stops Stops of a gradient.
 * @param opacity Opacity of the whole paint, 1 for none.
 * @param autoColor CSS color that stands in for `hex` null.
 * @returns Comma-separated color stops for a CSS gradient.
 */
export function getGradientStopsCss(
  stops: GradientStop[],
  opacity = 1,
  autoColor?: string,
): string {
  return getSortedStops(stops)
    .map(({ color, position }) => {
      const css = getColorCss(fadeColor(color, opacity), autoColor)
      return `${css} ${position * 100}%`
    })
    .join(', ')
}

/**
 * Turns a paint into a CSS background, e.g. one layer of the page or a
 * swatch. A radial gradient is an ellipse around its center whose radii
 * are relative to the width and height; a linear one turns its angle into
 * CSS, where 0 points up and angles run clockwise.
 * @param paint Paint of a fill or stroke.
 * @param autoColor CSS color that stands in for `hex` null, e.g. the
 *   series color in a swatch.
 * @returns A CSS color or gradient.
 */
export function getPaintCss(paint: Paint, autoColor?: string): string {
  if (paint.kind === 'solid') {
    return getColorCss(paint, autoColor)
  }
  const stops = getGradientStopsCss(paint.stops, paint.opacity, autoColor)
  if (paint.kind === 'linear') {
    return `linear-gradient(${90 - paint.angle}deg, ${stops})`
  }
  const size = `${paint.radius * 100}% ${paint.radius * 100}%`
  const center = `${paint.centerX * 100}% ${paint.centerY * 100}%`
  return `radial-gradient(${size} at ${center}, ${stops})`
}

/**
 * Start and end of a linear gradient inside the bounds of a shape, from 0
 * to 1 on both axes with y downward, as ECharts and SVG take them. The
 * ends reach the corners, so every angle covers the whole shape.
 * @param angle Angle of the gradient, 0 to the right and counterclockwise.
 * @returns Start point x, y and end point x2, y2.
 */
export function getLinearGradientPoints(angle: number): {
  x: number
  x2: number
  y: number
  y2: number
} {
  const radians = (angle * Math.PI) / 180
  const dx = Math.cos(radians)
  const dy = -Math.sin(radians)
  const reach = (Math.abs(dx) + Math.abs(dy)) / 2
  return {
    x: 0.5 - dx * reach,
    x2: 0.5 + dx * reach,
    y: 0.5 - dy * reach,
    y2: 0.5 + dy * reach,
  }
}
