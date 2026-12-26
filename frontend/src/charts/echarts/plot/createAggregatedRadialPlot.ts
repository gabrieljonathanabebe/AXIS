import { createAxisDateFormatter } from '@/charts/echarts/createAxisLabelFormatter'
import { getPaletteColor } from '@/charts/echarts/createColor'
import { createEffectOption } from '@/charts/echarts/createEffectOption'
import { createFillOption } from '@/charts/echarts/createFillOption'
import { createSeriesLabelOption } from '@/charts/echarts/createSeriesLabelOption'
import { createBorderOption } from '@/charts/echarts/createStrokeStyleOption'

import type { PieSeriesOption } from 'echarts'
import type { PlotInput, PlotOption } from './plotTypes'

// ===== CONSTANTS =============================================================
/** Name of a slice whose category is empty. */
const NO_CATEGORY = 'No category'

/** Outer radius in percent: with labels inside, and with labels outside. */
const OUTER_RADIUS = { inside: 68, outside: 55 }

/** Distance of outer labels from the edge of the canvas, in pixels. */
const LABEL_BLEED_MARGIN = 8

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
 * Labels outside take room: the pie shrinks, labels line up at the end of
 * short lines, and overlapping labels or those of tiny slices hide. A donut
 * shrinks its hole with it, so the ring keeps its shape.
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
  const outerRadius = labelsOutside ? OUTER_RADIUS.outside : OUTER_RADIUS.inside
  const innerRadius =
    (marks.sliceShape.innerRadius * outerRadius) / OUTER_RADIUS.inside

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
      bleedMargin: LABEL_BLEED_MARGIN,
      formatter: '{d}%',
      position: labelsOutside ? 'outer' : 'inside',
    },
    labelLayout: { hideOverlap: true },
    labelLine: { length: LABEL_LINE_LENGTH, length2: LABEL_LINE_LENGTH },
    minShowLabelAngle: MIN_LABEL_ANGLE,
    percentPrecision: 0,
    radius: data.type.hasHole
      ? [`${innerRadius}%`, `${outerRadius}%`]
      : [0, `${outerRadius}%`],
    stillShowZeroSum: false,
    type: 'pie',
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
    series: [series],
  }
}
