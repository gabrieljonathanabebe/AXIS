import { getSidePlaceStyle } from '@/charts/appearance/getSidePlaceStyle'
import PartTitle from '@/charts/appearance/PartTitle'
import { getDefaultColorScaleTitle } from '@/charts/data/getChartTitle'
import { createAxisLabelFormatter } from '@/charts/echarts/createAxisLabelFormatter'
import { getSideOrientation } from '@/shared/blocks/anchor'
import { getGradientStopsCss, getPaintCss } from '@/shared/blocks/paint'
import { getTextStyleCss } from '@/shared/blocks/textStyle'
import SurfaceBorder from '@/shared/ui/display/SurfaceBorder'
import { getColorScaleRange } from './getColorScaleRange'
import { getColorScaleTicks } from './getColorScaleTicks'

import type { CSSProperties } from 'react'
import type { DataColor } from '@/charts/appearance/marks/dataColor'
import type { ResolvedChartData } from '@/charts/data/resolveChartData'
import type { ChartResult } from '@/charts/data/useChartResult'
import type { Side } from '@/shared/blocks/anchor'
import type { ColorScaleAppearance } from './colorScale'

import './ChartColorScale.css'

// ===== TYPES =================================================================
/** Place of the scale and the size of its bar, read by the bar and ticks. */
type ScaleStyle = CSSProperties & {
  '--color-scale-length': string
  '--color-scale-thickness': string
}

type ChartColorScaleProps = {
  appearance: ColorScaleAppearance
  data: ResolvedChartData
  plotInsets: Record<Side, number>
  result: ChartResult
  scale: DataColor['scale']
}

/** Text, mark color, mark width and turn the ticks of the scale share. */
type TicksStyle = CSSProperties & {
  '--color-scale-label-rotation': string
  '--color-scale-tick-color': string
  '--color-scale-tick-width': string
}

/** Place of one tick along the bar, from the minimum at 0 %. */
type TickStyle = CSSProperties & {
  '--color-scale-tick-position': string
}

// ===== HELPERS ===============================================================
/**
 * Classes of a tick; one at an end of the bar aligns inward, so its value
 * stays within the length of the bar, e.g. the minimum on the left.
 * @param share Place of the tick, from 0 at the minimum to 1 at the maximum.
 * @returns The tick class, with `is-start` or `is-end` at an end.
 */
function getTickClassName(share: number): string {
  if (share === 0) {
    return 'chart-color-scale-tick is-start'
  }
  if (share === 1) {
    return 'chart-color-scale-tick is-end'
  }
  return 'chart-color-scale-tick'
}

// ===== COMPONENT =============================================================
/**
 * Continuous color scale of a chart, as HTML in its place next to the
 * canvas: its title, a gradient bar in the stops of the marks, its values
 * on the side away from the plot like at an axis. At the left or right
 * the bar stands upright with the maximum on top and the title reads
 * from bottom to top; at the top or bottom it lies with the minimum on
 * the left. Values show as numbers or, for a date field, as dates.
 * @param props Appearance, resolved data, room around the plot, query
 *   results and the scale of the marks.
 * @returns The scale, or nothing while it is hidden or without a range.
 */
function ChartColorScale({
  appearance,
  data,
  plotInsets,
  result,
  scale,
}: ChartColorScaleProps) {
  const { anchor, border, labels, shape, size, ticks, title } = appearance
  const range = getColorScaleRange({ data, result, scale })
  if (!appearance.visible || !anchor || !range) {
    return null
  }
  const isVertical = getSideOrientation(anchor.side) === 'vertical'
  const tickValues = getColorScaleTicks(range, labels.tickCount)
  const formatValue = createAxisLabelFormatter('color', labels, data) ?? String
  const { max, min } = range
  const span = max - min
  const placeStyle: ScaleStyle = {
    ...getSidePlaceStyle(anchor, plotInsets),
    '--color-scale-length': `${size.length}px`,
    '--color-scale-thickness': `${size.thickness}px`,
  }
  const barStyle: CSSProperties = {
    background: `linear-gradient(${isVertical ? 'to top' : 'to right'}, ${getGradientStopsCss(scale.stops)})`,
    borderRadius: shape.borderRadius,
  }
  const ticksStyle: TicksStyle = {
    ...getTextStyleCss(labels.textStyle),
    '--color-scale-label-rotation': `${labels.rotation}deg`,
    '--color-scale-tick-color': ticks.visible
      ? getPaintCss(ticks.paint)
      : 'transparent',
    '--color-scale-tick-width': `${ticks.width}px`,
  }

  /**
   * Share of the bar up to a value.
   * @param value Value of a tick.
   * @returns From 0 at the minimum to 1 at the maximum; the middle for a
   *   range without span.
   */
  function getTickShare(value: number): number {
    return span > 0 ? (value - min) / span : 0.5
  }

  return (
    <div
      className={`chart-color-scale is-${anchor.side}${isVertical ? ' is-vertical' : ''}`}
      style={placeStyle}
    >
      <div className="chart-color-scale-body">
        <PartTitle
          orientation={isVertical ? 'vertical' : 'horizontal'}
          text={title.text ?? getDefaultColorScaleTitle(data)}
          title={title}
        />
        <div className="chart-color-scale-axis">
          <span className="chart-color-scale-bar" style={barStyle}>
            {border.visible ? (
              <SurfaceBorder radius={shape.borderRadius} stroke={border} />
            ) : null}
          </span>
          {labels.visible || ticks.visible ? (
            <div className="chart-color-scale-ticks" style={ticksStyle}>
              {tickValues.map((value) => {
                const share = getTickShare(value)
                const tickStyle: TickStyle = {
                  '--color-scale-tick-position': `${share * 100}%`,
                }
                return (
                  <span
                    className={getTickClassName(share)}
                    key={value}
                    style={tickStyle}
                  >
                    <span className="chart-color-scale-tick-mark" />
                    {labels.visible ? (
                      <span className="chart-color-scale-label">
                        {formatValue(value)}
                      </span>
                    ) : null}
                  </span>
                )
              })}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export default ChartColorScale
