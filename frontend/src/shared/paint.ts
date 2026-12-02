import { getColorCss, mixColorValues } from './colorValue'

import type { ColorValue } from './colorValue'

// ===== TYPES =================================================================
/** Course of a gradient: along its angle, or from the center outward. */
export type GradientType = 'linear' | 'radial'

/** One color of a gradient; opacity and position run from 0 to 1. */
export type GradientStop = {
  color: ColorValue
  opacity: number
  position: number
}

/**
 * Center and size of a radial gradient, each from 0 to 1 relative to the
 * width and height of its area. The radius is relative too, so the
 * gradient is an ellipse in the proportions of the area; 0.5 from the
 * center reaches the edges.
 */
export type RadialShape = {
  centerX: number
  centerY: number
  radius: number
}

/**
 * Color of an area or line: solid, or a gradient between its stops. Each
 * color may be the data color, e.g. a bar that fades out in the color of
 * its series. A linear gradient runs toward its angle in degrees, 0 to
 * the right and counterclockwise like the rotation of axis labels; a
 * radial one runs from its center outward and ignores the angle. Each
 * type keeps the fields of the other, so switching back restores them.
 */
export type Paint =
  | { color: ColorValue; kind: 'solid' }
  | ({
      angle: number
      kind: 'gradient'
      stops: GradientStop[]
      type: GradientType
    } & RadialShape)

/** Choice of the type buttons: one color, or a linear or radial gradient. */
export type PaintType = 'solid' | GradientType

/**
 * Colors a place offers: its own, only the data color, e.g. the marks
 * under a continuous color scale, or both, e.g. the fill of a bar.
 */
type PaintColors = 'both' | 'data' | 'own'

/**
 * What a place lets its paint be: the colors it offers and the types its
 * editor offers, in the order of the type menu.
 */
export type PaintOptions = {
  colors: PaintColors
  types: PaintType[]
}

// ===== CONSTANTS =============================================================
/** Angle a new gradient starts with: downward, toward the axis. */
export const DEFAULT_GRADIENT_ANGLE = -90

/** Shape a new radial gradient starts with: from the center to the edges. */
export const DEFAULT_RADIAL_SHAPE: RadialShape = {
  centerX: 0.5,
  centerY: 0.5,
  radius: 0.5,
}

/** Every paint type, in the order the type buttons offer them. */
export const PAINT_TYPES: PaintType[] = ['solid', 'linear', 'radial']

/** Paint of an area, e.g. a background: own colors, every type. */
export const SURFACE_PAINT_OPTIONS: PaintOptions = {
  colors: 'own',
  types: PAINT_TYPES,
}

/** Paint of a line, e.g. a border or gridlines: own colors, no radial. */
export const STROKE_PAINT_OPTIONS: PaintOptions = {
  colors: 'own',
  types: ['solid', 'linear'],
}

/** One own color, e.g. of a text, an effect or a stop. */
export const SOLID_PAINT_OPTIONS: PaintOptions = {
  colors: 'own',
  types: ['solid'],
}

/** Name of each paint type, e.g. on its type button or in its field. */
export const PAINT_TYPE_LABELS = {
  linear: 'Linear',
  radial: 'Radial',
  solid: 'Solid',
} satisfies Record<PaintType, string>

// ===== FUNCTIONS =============================================================
/**
 * Creates a solid paint of one color, e.g. to edit a color that a place
 * stores without a paint.
 * @param color Color of the paint.
 * @returns A solid paint.
 */
export function createSolidPaint(color: ColorValue): Paint {
  return { color, kind: 'solid' }
}

/**
 * Tells whether a paint uses the data color anywhere, solid or in a stop;
 * without a series color, e.g. under a continuous color scale, the
 * chart cannot draw it.
 * @param paint Paint of a fill or stroke.
 * @returns True when a color of the paint is the data color.
 */
export function hasSeriesColor(paint: Paint): boolean {
  const colors =
    paint.kind === 'solid'
      ? [paint.color]
      : paint.stops.map((stop) => stop.color)
  return colors.some((color) => color.kind === 'series')
}

/**
 * Tells whether a paint has anything to choose behind its swatch: a
 * gradient always, a solid paint when its place offers another type or
 * an own color; the data color alone has nothing to pick.
 * @param paint Paint of a fill or stroke.
 * @param options Colors and types its place offers.
 * @returns True when the swatch opens an editor.
 */
export function hasPaintChoice(paint: Paint, options: PaintOptions): boolean {
  return (
    paint.kind === 'gradient' ||
    options.types.length > 1 ||
    options.colors !== 'data'
  )
}

/**
 * Creates a linear gradient from left to right, e.g. to show the stops
 * of a color scale in a swatch.
 * @param stops Stops of the gradient.
 * @returns A linear paint at angle 0.
 */
export function createLinearPaint(stops: GradientStop[]): Paint {
  return {
    ...DEFAULT_RADIAL_SHAPE,
    angle: 0,
    kind: 'gradient',
    stops,
    type: 'linear',
  }
}

/**
 * Color that stands for a paint, e.g. the default swatch of a border.
 * @param paint Paint with its own color.
 * @returns The solid color or the color of the first stop.
 */
export function getPaintColor(paint: Paint): ColorValue {
  return paint.kind === 'solid' ? paint.color : paint.stops[0].color
}

/**
 * Type of a paint for the type buttons.
 * @param paint Paint of a fill or stroke.
 * @returns Solid, linear or radial.
 */
export function getPaintType(paint: Paint): PaintType {
  return paint.kind === 'solid' ? 'solid' : paint.type
}

/**
 * Creates the stops of a gradient in one color, e.g. a surface that fades
 * from 94 % to 49 % or a glow that fades out.
 * @param color Color of every stop.
 * @param stops Opacity and position of each stop.
 * @returns The stops in that color.
 */
export function createColorStops(
  color: ColorValue,
  stops: Omit<GradientStop, 'color'>[],
): GradientStop[] {
  return stops.map((stop) => ({ ...stop, color }))
}

/**
 * Switches a paint to another type. A new gradient runs opaque from the
 * solid color to itself until an end color is picked; the data color has
 * no second color, so it fades out instead. Back to solid keeps the first
 * stop's color.
 * @param paint Current paint.
 * @param type Chosen type.
 * @returns The paint of the new type.
 */
export function changePaintType(paint: Paint, type: PaintType): Paint {
  if (type === 'solid') {
    return { color: getPaintColor(paint), kind: 'solid' }
  }
  if (paint.kind === 'gradient') {
    return { ...paint, type }
  }
  return {
    ...DEFAULT_RADIAL_SHAPE,
    angle: DEFAULT_GRADIENT_ANGLE,
    kind: 'gradient',
    stops: [
      { color: paint.color, opacity: 1, position: 0 },
      {
        color: paint.color,
        opacity: paint.color.kind === 'series' ? 0 : 1,
        position: 1,
      },
    ],
    type,
  }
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
    color: mixColorValues(previous.color, next.color, share),
    opacity: previous.opacity + (next.opacity - previous.opacity) * share,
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
 * preview of a gradient field.
 * @param stops Stops of a gradient.
 * @param opacity Opacity folded into every stop, 1 for none.
 * @returns Comma-separated color stops for a CSS gradient.
 */
export function getGradientStopsCss(
  stops: GradientStop[],
  opacity = 1,
): string {
  return getSortedStops(stops)
    .map((stop) => {
      const color = getColorCss(stop.color, stop.opacity * opacity)
      return `${color} ${stop.position * 100}%`
    })
    .join(', ')
}

/**
 * Turns a paint into a CSS background, e.g. one layer of the canvas or a
 * container. A radial gradient is an ellipse around its center whose
 * radii are relative to the width and height; a linear one turns its
 * angle into CSS, where 0 points up and angles run clockwise.
 * @param paint Paint with its own color.
 * @param opacity Opacity folded into every color, 1 for none.
 * @returns A CSS color or gradient.
 */
export function getPaintCss(paint: Paint, opacity = 1): string {
  if (paint.kind === 'solid') {
    return getColorCss(paint.color, opacity)
  }
  const stops = getGradientStopsCss(paint.stops, opacity)
  if (paint.type === 'linear') {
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
