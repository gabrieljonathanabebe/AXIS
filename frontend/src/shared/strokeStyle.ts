import type { Paint } from './paint'

// ===== TYPES =================================================================
/** How a line is dashed; ECharts and SVG both know these values. */
export type LineStyle = 'solid' | 'dashed' | 'dotted'

/**
 * How a line or outline looks, e.g. the border of a container or a line in
 * its data color: its paint like a fill, its dash and width.
 */
export type StrokeStyle = {
  lineStyle: LineStyle
  opacity: number
  paint: Paint
  width: number
}

/**
 * A stroke with an eye, e.g. a border or the gridlines of an axis: hiding
 * it keeps its values, so showing it again brings them back.
 */
export type StrokeAppearance = {
  visible: boolean
  stroke: StrokeStyle
}
