import { resolveSurface } from '@/style/resolveSurface'

import type { Chart, ChartAppearance } from '@/charts/chartDefinition'
import type {
  ChartCoordinates,
  ChartMark,
  ChartTypeDefinition,
} from '@/charts/chartTypeDefinitions'
import type { ResolvedChartData } from '@/charts/data/resolveChartData'
import type { Anchor } from '@/shared/blocks/anchor'
import type { Color } from '@/shared/blocks/color'
import type { Paint } from '@/shared/blocks/paint'
import type { Stroke } from '@/shared/blocks/stroke'
import type { TextStyle } from '@/shared/blocks/textStyle'
import type { Title } from '@/shared/blocks/title'
import type { ResolvedStyle } from '@/style/resolveStyle'
import type { StyleColors } from '@/style/styleRecipes'
import type { AxisAppearance } from './axes/axis'
import type { AxisLabels } from './axes/axisLabels'
import type { LegendSymbol } from './legend/legend'
import type { MarksAppearance } from './marks/marks'

// ===== CONSTANTS =============================================================
/** Place of the legend on Auto: beside a round chart, below one with axes. */
const LEGEND_ANCHORS: Record<ChartCoordinates, Anchor> = {
  cartesian: { alignment: 'center', side: 'bottom' },
  radial: { alignment: 'center', side: 'right' },
}

/** Place of the color scale on Auto: centered on the right. */
const COLOR_SCALE_ANCHOR: Anchor = { alignment: 'center', side: 'right' }

/** Symbol of the legend entries on Auto: that of the marks. */
const LEGEND_SYMBOLS: Record<
  ChartMark,
  (marks: MarksAppearance) => LegendSymbol
> = {
  bar: () => 'rect',
  line: () => 'line',
  point: (marks) => marks.pointShape.symbol,
  slice: () => 'rect',
}

// ===== HELPERS ===============================================================
/**
 * Gives a color without hex the color of its place; its own color stays.
 * @param color Color as stored.
 * @param hex Color of the place, e.g. the muted text of the style.
 * @returns The color with a hex value.
 */
function fillColor(color: Color, hex: string): Color {
  return { ...color, hex: color.hex ?? hex }
}

/**
 * Gives a paint the color of its place where it has none, also in the
 * stops of a gradient.
 * @param paint Paint as stored.
 * @param hex Color of the place.
 * @returns The paint with hex values only.
 */
function fillPaint(paint: Paint, hex: string): Paint {
  if (paint.kind === 'solid') {
    return { ...paint, hex: paint.hex ?? hex }
  }
  const stops = paint.stops.map((stop) => {
    return { ...stop, color: fillColor(stop.color, hex) }
  })
  return { ...paint, stops }
}

/**
 * Gives a line the color of its place, e.g. an axis line.
 * @param stroke Line as stored.
 * @param hex Color of the place.
 * @returns The line with its color.
 */
function fillStroke(stroke: Stroke, hex: string): Stroke {
  return { ...stroke, paint: fillPaint(stroke.paint, hex) }
}

/**
 * Gives a text the color of its place, e.g. a legend entry.
 * @param textStyle Text as stored.
 * @param hex Color of the place.
 * @returns The text with its color.
 */
function fillTextStyle(textStyle: TextStyle, hex: string): TextStyle {
  return { ...textStyle, color: fillColor(textStyle.color, hex) }
}

/**
 * Gives a title the color of its place, e.g. that of an axis.
 * @param title Title as stored.
 * @param hex Color of the place.
 * @returns The title with its color.
 */
function fillTitle(title: Title, hex: string): Title {
  return { ...title, textStyle: fillTextStyle(title.textStyle, hex) }
}

/**
 * Gives labels the color of their place, e.g. at the color scale.
 * @param labels Labels as stored.
 * @param hex Color of the place.
 * @returns The labels with their color.
 */
function fillLabels(labels: AxisLabels, hex: string): AxisLabels {
  return { ...labels, textStyle: fillTextStyle(labels.textStyle, hex) }
}

/**
 * Resolves an axis: texts muted, line and gridlines in their colors.
 * @param axis Axis as stored.
 * @param colors Colors of the style.
 * @returns The axis without null from the style.
 */
function resolveAxis(
  axis: AxisAppearance,
  colors: StyleColors,
): AxisAppearance {
  return {
    ...axis,
    gridLines: fillStroke(axis.gridLines, colors.gridLine),
    labels: fillLabels(axis.labels, colors.textMuted),
    line: fillStroke(axis.line, colors.axis),
    title: fillTitle(axis.title, colors.textMuted),
  }
}

/**
 * Resolves the marks: the palette of the style, its first color for one
 * color, the border and labels in the colors of the style, the placement
 * of the type. Fill, line and area keep the data color (null).
 * @param marks Marks as stored.
 * @param type Type of the chart.
 * @param style Resolved style of the dashboard.
 * @returns The marks without null from type or style.
 */
function resolveMarks(
  marks: MarksAppearance,
  type: ChartTypeDefinition,
  style: ResolvedStyle,
): MarksAppearance {
  const { border, color, labels } = marks
  const palette = color.palette ?? style.palette
  return {
    ...marks,
    border: fillStroke(border, style.colors.border),
    color: { ...color, palette, single: fillColor(color.single, palette[0]) },
    labels: {
      ...labels,
      placement: labels.placement ?? type.dataLabelPlacements[0],
      textStyle: fillTextStyle(labels.textStyle, style.colors.text),
    },
  }
}

// ===== FUNCTIONS =============================================================
/**
 * Fills in what a chart leaves to its type or the style; a value of its
 * own wins. What stays null means the same when drawn: the data color of
 * fill, line and area, bounds and tick count from the data, the name of
 * the field as a title, points only when few (11.5).
 * @param chart Chart as stored; only its appearance counts.
 * @param data Resolved data, e.g. for the type.
 * @param style Resolved style of the dashboard.
 * @returns The appearance to draw and to show behind Auto.
 */
export function resolveChartAppearance(
  { appearance }: Pick<Chart, 'appearance'>,
  { type }: ResolvedChartData,
  style: ResolvedStyle,
): ChartAppearance {
  const { colorScale, legend, marks, tooltip } = appearance
  const { colors } = style
  return {
    marks: resolveMarks(marks, type, style),
    xAxis: resolveAxis(appearance.xAxis, colors),
    yAxis: resolveAxis(appearance.yAxis, colors),
    legend: {
      ...legend,
      ...resolveSurface(legend, 'legend', style),
      anchor: legend.anchor ?? LEGEND_ANCHORS[type.coordinates],
      items: {
        ...legend.items,
        symbol: legend.items.symbol ?? LEGEND_SYMBOLS[type.mark](marks),
      },
      textStyle: fillTextStyle(legend.textStyle, colors.text),
    },
    colorScale: {
      ...colorScale,
      anchor: colorScale.anchor ?? COLOR_SCALE_ANCHOR,
      border: fillStroke(colorScale.border, colors.border),
      labels: fillLabels(colorScale.labels, colors.textMuted),
      ticks: fillStroke(colorScale.ticks, colors.axis),
      title: fillTitle(colorScale.title, colors.textMuted),
    },
    tooltip: {
      ...tooltip,
      ...resolveSurface(tooltip, 'tooltip', style),
      textStyle: fillTextStyle(tooltip.textStyle, colors.text),
    },
  }
}
