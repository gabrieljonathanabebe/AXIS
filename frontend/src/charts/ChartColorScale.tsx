import { getRectInFrame } from '@/objects/elementRect'
import { getColorCss } from '@/shared/colorValue'
import { createNumberFormatter } from '@/shared/format/formatNumber'
import { getGradientStopsCss, getPaintColor } from '@/shared/paint'
import { getSideOrientation } from '@/shared/position'
import { getTextStyleCss } from '@/shared/textStyle'
import SurfaceBorder from '@/shared/ui/display/SurfaceBorder'
import { getColorScaleTicks } from './getColorScaleTicks'

import type { CSSProperties, PointerEvent } from 'react'
import type { ShowFormatHint } from '@/objects/object'
import type { GradientStop } from '@/shared/paint'
import type { Side } from '@/shared/position'
import type { NumericDomain } from './getNumericDomain'
import type { ChartFormatElement, ColorScaleAppearance } from './types'

// ===== TYPES =================================================================
/** Place of the scale and the size of its bar, read by the bar and ticks. */
type ScaleStyle = CSSProperties & {
  '--color-scale-length': string
  '--color-scale-thickness': string
}

type ChartColorScaleProps = {
  plotInsets: Record<Side, number>
  range: NumericDomain
  scale: ColorScaleAppearance
  stops: GradientStop[]
  title: string
  onHover: ShowFormatHint<ChartFormatElement>
}

/** Text, mark color and mark width the ticks of the scale share. */
type TicksStyle = CSSProperties & {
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
 * canvas: its title above a gradient bar, its values on the side away
 * from the plot like at an axis. At the left or right the bar stands
 * upright with the maximum on top, at the top or bottom it lies with the
 * minimum on the left. It centers on the plot and is a format region.
 * @param props Room around the plot, range, appearance, gradient stops
 *   and title of the scale, and the format hint on hover.
 */
function ChartColorScale({
  plotInsets,
  range,
  scale,
  stops,
  title,
  onHover,
}: ChartColorScaleProps) {
  const { alignment, side } = scale.position
  const isVertical = getSideOrientation(side) === 'vertical'
  const ticks = getColorScaleTicks(range, scale.labels.tickCount)
  const formatValue = createNumberFormatter(scale.labels.numberFormat)
  const span = range.max - range.min
  const sizeStyle = {
    '--color-scale-length': `${scale.size.length}px`,
    '--color-scale-thickness': `${scale.size.thickness}px`,
  }
  const placeStyle: ScaleStyle = isVertical
    ? {
        ...sizeStyle,
        alignItems: alignment,
        gridArea: side,
        paddingBottom: plotInsets.bottom,
        paddingTop: plotInsets.top,
      }
    : {
        ...sizeStyle,
        gridArea: side,
        justifyItems: alignment,
        paddingLeft: plotInsets.left,
        paddingRight: plotInsets.right,
      }
  const barStyle: CSSProperties = {
    background: `linear-gradient(${isVertical ? 'to top' : 'to right'}, ${getGradientStopsCss(stops)})`,
    borderRadius: scale.bar.shape.borderRadius,
  }
  const { stroke } = scale.ticks
  const ticksStyle: TicksStyle = {
    ...getTextStyleCss(scale.labels.textStyle),
    '--color-scale-tick-color': scale.ticks.visible
      ? getColorCss(getPaintColor(stroke.paint), stroke.opacity)
      : 'transparent',
    '--color-scale-tick-width': `${stroke.width}px`,
  }

  /**
   * Makes one part of the scale a format region of its own, like the parts
   * of an axis: the bar opens the whole scale, the title and the labels
   * their group.
   * @param element Format element of the part.
   * @returns Its element and the hint on hover.
   */
  function getRegionProps(element: ChartFormatElement) {
    return {
      'data-format-element': element,
      onPointerEnter: (event: PointerEvent<HTMLElement>) => {
        const rect = getRectInFrame(event.currentTarget)
        if (rect) {
          onHover({ element, rect })
        }
      },
      onPointerLeave: () => onHover(null),
    }
  }

  /** Share of the bar up to a value, from 0 at the minimum to 1. */
  function getTickShare(value: number): number {
    return span > 0 ? (value - range.min) / span : 0.5
  }

  return (
    <div
      className={`chart-color-scale is-${side} ${
        isVertical ? 'is-vertical' : ''
      }`}
      style={placeStyle}
    >
      <div className="chart-color-scale-body">
        {scale.title.visible && title ? (
          <span
            className="chart-color-scale-title"
            style={getTextStyleCss(scale.title.textStyle)}
            {...getRegionProps('colorScaleTitle')}
          >
            {title}
          </span>
        ) : null}
        <div className="chart-color-scale-axis">
          <span
            className="chart-color-scale-bar"
            style={barStyle}
            {...getRegionProps('colorScale')}
          >
            {scale.bar.border.visible ? (
              <SurfaceBorder
                radius={scale.bar.shape.borderRadius}
                stroke={scale.bar.border.stroke}
              />
            ) : null}
          </span>
          {scale.labels.visible || scale.ticks.visible ? (
            <div
              className="chart-color-scale-ticks"
              style={ticksStyle}
              {...getRegionProps('colorScaleLabels')}
            >
              {ticks.map((value) => {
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
                    {scale.labels.visible ? (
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
