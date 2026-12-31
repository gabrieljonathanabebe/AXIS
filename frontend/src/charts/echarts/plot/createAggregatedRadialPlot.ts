import { createAxisDateFormatter } from '@/charts/echarts/createAxisLabelFormatter'
import { getPaletteColor } from '@/charts/echarts/createColor'
import { createEffectOption } from '@/charts/echarts/createEffectOption'
import { createFillOption } from '@/charts/echarts/createFillOption'
import { createSeriesLabelOption } from '@/charts/echarts/createSeriesLabelOption'
import { createBorderOption } from '@/charts/echarts/createStrokeStyleOption'

import type { EChartsOption, PieSeriesOption } from 'echarts'
import type { PlotInput, PlotOption } from './plotTypes'

// ===== CONSTANTS =============================================================
/** Name of a slice whose category is empty. */
const NO_CATEGORY = 'No category'

/**
 * Outer radius in percent of the room; the rest keeps a slice that grows
 * under the pointer and a label above the pie inside the canvas.
 */
const OUTER_RADIUS = 90

/** Outer radius in percent that the inner radius of a donut refers to. */
const SHAPE_OUTER_RADIUS = 68

/** Width of an outer label like "38%", in font sizes. */
const LABEL_WIDTH = 2.25

/** Least width that outer labels leave to the pie, in pixels. */
const MIN_PIE_WIDTH = 100

/**
 * Length of both parts of the line to an outer label, in pixels; short,
 * so the labels of a small chart keep room for their text.
 */
const LABEL_LINE_LENGTH = 6

/** Smallest angle of a slice that still shows its label, in degrees. */
const MIN_LABEL_ANGLE = 6

// ===== FUNCTION ==============================================================
/**
 * Builds the single series of a pie or donut chart. Every slice takes its
 * palette color and glows in it; fill, border and labels apply to all.
 * The pie fills its canvas. Labels outside only take the room they need on
 * both sides: they line up at the end of short lines, and overlapping
 * labels or those of tiny slices hide. On a narrow canvas all of them hide,
 * so the pie does not get tiny.
 * @param input Resolved data and appearance, results and selection.
 * @returns Pie series and legend entries; radial charts have no axes.
 */
export function createAggregatedRadialPlot(input: PlotInput): PlotOption {
  // ===== CONSTANTS ===========================================================
  const { appearance, data, result, selection, style } = input
  const { marks } = appearance
  const palette = marks.color.palette ?? style.palette
  const basePoints = result.result?.points ?? []
  const points = selection ? (result.highlight?.points ?? []) : basePoints
  const categories = basePoints.map((point) => point.x ?? NO_CATEGORY)
  const formatCategory = createAxisDateFormatter(
    'x',
    appearance.xAxis.labels,
    data,
  )
  const labelsOutside =
    marks.labels.visible && marks.labels.placement !== 'inside'
  const labelRoom = labelsOutside
    ? 2 * LABEL_LINE_LENGTH + LABEL_WIDTH * marks.labels.textStyle.fontSize
    : 0
  const innerRadius =
    (marks.sliceShape.innerRadius * OUTER_RADIUS) / SHAPE_OUTER_RADIUS

  const seriesData: NonNullable<PieSeriesOption['data']> = points.flatMap(
    (point) => {
      if (typeof point.value !== 'number') {
        return []
      }
      const name = point.x ?? NO_CATEGORY
      const colorIndex = Math.max(categories.indexOf(name), 0)
      const color = getPaletteColor(palette, colorIndex)
      return [
        {
          itemStyle: {
            ...createEffectOption(marks.effect, color),
            ...createFillOption(marks.fill, color),
          },
          name,
          value: point.value,
        },
      ]
    },
  )

  const series: PieSeriesOption = {
    avoidLabelOverlap: true,
    data: seriesData,
    itemStyle: createBorderOption(marks.border),
    label: {
      ...createSeriesLabelOption(marks.labels),
      alignTo: 'labelLine',
      bleedMargin: -labelRoom,
      formatter: '{d}%',
      position: labelsOutside ? 'outer' : 'inside',
    },
    labelLayout: { hideOverlap: true },
    labelLine: { length: LABEL_LINE_LENGTH, length2: LABEL_LINE_LENGTH },
    left: labelRoom,
    minShowLabelAngle: MIN_LABEL_ANGLE,
    percentPrecision: 0,
    radius: data.type.hasHole
      ? [`${innerRadius}%`, `${OUTER_RADIUS}%`]
      : [0, `${OUTER_RADIUS}%`],
    right: labelRoom,
    stillShowZeroSum: false,
    type: 'pie',
  }

  /**
   * Shows or hides the outer labels together with their room.
   * @param show Whether they show.
   * @returns The part of the series that changes with it.
   */
  function createOuterLabels(show: boolean): EChartsOption {
    const room = show ? labelRoom : 0
    return {
      series: [{ label: { show }, left: room, right: room, type: 'pie' }],
    }
  }

  // ===== RETURN ==============================================================
  return {
    legend: categories.map((name, index) => {
      return {
        color: getPaletteColor(palette, index),
        label: formatCategory?.(name),
        name,
      }
    }),
    media: labelsOutside
      ? [
          {
            option: createOuterLabels(false),
            query: { maxWidth: 2 * labelRoom + MIN_PIE_WIDTH },
          },
          { option: createOuterLabels(true) },
        ]
      : undefined,
    series: [series],
  }
}
