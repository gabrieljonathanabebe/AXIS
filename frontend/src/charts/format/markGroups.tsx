import {
  ArrowDownToLine,
  ArrowUpToLine,
  ChartLine,
  ChartSpline,
  Circle,
  CircleDot,
  CircleDotDashed,
  Diamond,
  Donut,
  Scaling,
  Square,
  SquareRoundCorner,
  Triangle,
  UnfoldHorizontal,
} from 'lucide-react'

import {
  getChartDefinition,
  isRadialChartType,
} from '@/charts/chartDefinitions'
import { getColorEncodingMode } from '@/charts/getColorEncodingMode'
import { isMarkEffect } from '@/shared/effect'
import { PAINT_TYPES } from '@/shared/paint'
import NumberControl from '@/shared/ui/controls/NumberControl'
import SegmentedControl from '@/shared/ui/controls/SegmentedControl'
import BorderGroup from '@/shared/ui/groups/BorderGroup'
import EffectsGroup from '@/shared/ui/groups/EffectsGroup'
import Group from '@/shared/ui/groups/Group'
import StrokeGroup from '@/shared/ui/groups/StrokeGroup'
import PaintRow from '@/shared/ui/rows/PaintRow'
import Row from '@/shared/ui/rows/Row'
import DataColorGroup from './DataColorGroup'
import DataLabelsGroup from './DataLabelsGroup'
import TooltipGroup from './TooltipGroup'

import type { ReactNode } from 'react'
import type {
  ChartFormatProps,
  LinePoints,
  ScatterSymbol,
} from '@/charts/types'
import type { Effect, MarkEffect } from '@/shared/effect'
import type { OptionItem } from '@/shared/optionItem'
import type { PaintOptions } from '@/shared/paint'

// ===== TYPES =================================================================
/** One place of the marks element, e.g. its fill. */
export type MarkGroupKey = (typeof MARK_GROUP_ORDER)[number]

/** Groups a chart type fills; places it does not have stay empty. */
type MarkGroups = Partial<Record<MarkGroupKey, ReactNode>>

/** Marks that are filled shapes with a border: points, bars, segments. */
type FilledMarkKey = 'bar' | 'pie' | 'scatter'

type MarkGroupProps = Pick<ChartFormatProps, 'actions' | 'chart'>

/** Course of a line between its points: straight or a smooth curve. */
type LineCurve = 'smooth' | 'straight'

// ===== CONSTANTS =============================================================
/**
 * Fixed order of the groups of the marks element, the same for every
 * chart type: Data color → Shape → Fill → Stroke → Effect → Points →
 * Labels → Tooltip. Data color says what the data color is; Fill, Area
 * and Line draw with it, a line in the place of the stroke.
 */
export const MARK_GROUP_ORDER = [
  'dataColor',
  'shape',
  'fill',
  'stroke',
  'effect',
  'points',
  'labels',
  'tooltip',
] as const

/**
 * Fill of a mark or the area of a line: every type, always in the data
 * color, which the group Data color sets; a gradient fades it.
 */
const MARK_FILL_PAINT_OPTIONS: PaintOptions = {
  colors: 'data',
  types: PAINT_TYPES,
}

/** Line of a line chart: solid or a fade of the data color, no radial. */
const MARK_LINE_PAINT_OPTIONS: PaintOptions = {
  colors: 'data',
  types: ['solid', 'linear'],
} /**
 * Marks under a continuous color scale: only the data color, which the
 * visual map of the scale sets per mark.
 */
const SCALED_MARK_PAINT_OPTIONS: PaintOptions = {
  colors: 'data',
  types: ['solid'],
}

/** Effect kinds of a mark: ECharts draws one blurred shadow per mark. */
const MARK_EFFECT_KINDS: MarkEffect['kind'][] = ['glow', 'shadow']

/** Strongest blur of a mark effect; wider blurs wash out and cost time. */
const MAX_MARK_EFFECT_BLUR = 40

const lineCurveOptions = [
  { icon: ChartLine, label: 'Straight', value: 'straight' },
  { icon: ChartSpline, label: 'Smooth', value: 'smooth' },
] satisfies OptionItem<LineCurve>[]

const linePointsOptions = [
  { icon: CircleDotDashed, label: 'Auto', value: 'auto' },
  { icon: CircleDot, label: 'Always', value: 'on' },
] satisfies OptionItem<LinePoints>[]

const scatterSymbolOptions = [
  { icon: Circle, label: 'Circle', value: 'circle' },
  { icon: Square, label: 'Square', value: 'rect' },
  { icon: Triangle, label: 'Triangle', value: 'triangle' },
  { icon: Diamond, label: 'Diamond', value: 'diamond' },
] satisfies OptionItem<ScatterSymbol>[]

// ===== HELPERS ===============================================================
/**
 * Effect group of one mark: without an effect only the plus in its
 * heading, which adds a glow, else the row of the effect. A mark has one
 * effect, so the group sees it as a list of none or one.
 * @param label Name of the mark for screen readers, e.g. "Bar".
 * @param effect Effect of the mark.
 * @param onChange Saves the changed effect.
 * @returns The effect group.
 */
function getEffectGroup(
  label: string,
  effect: Effect,
  onChange: (effect: Effect) => void,
): ReactNode {
  return (
    <EffectsGroup
      kinds={MARK_EFFECT_KINDS}
      label={label}
      max={1}
      maxBlur={MAX_MARK_EFFECT_BLUR}
      title="Effect"
      value={effect.kind === 'none' ? [] : [effect]}
      onChange={(effects) => {
        onChange(effects.find(isMarkEffect) ?? { kind: 'none' })
      }}
    />
  )
}

/**
 * Fill, border and effect of a filled mark; points, bars and pie segments
 * share them.
 * @param props Actions and chart of the chart.
 * @param mark Appearance key of the mark.
 * @param label Name of the mark for screen readers, e.g. "Bar".
 * @param fillOptions Colors and types the fill allows.
 * @returns The fill, stroke and effect groups.
 */
function getFilledMarkGroups(
  { actions, chart }: MarkGroupProps,
  mark: FilledMarkKey,
  label: string,
  fillOptions: PaintOptions,
): MarkGroups {
  const { border, effect, fill } = chart.spec.appearance[mark]
  return {
    fill: (
      <Group title="Fill">
        <PaintRow
          label={`${label} fill`}
          options={fillOptions}
          value={fill}
          onChange={(value) => actions.setChartAppearance(mark, 'fill', value)}
        />
      </Group>
    ),
    effect: getEffectGroup(label, effect, (value) => {
      actions.setChartAppearance(mark, 'effect', value)
    }),
    stroke: (
      <BorderGroup
        label={label}
        value={border}
        onChange={(value) => actions.setChartAppearance(mark, 'border', value)}
      />
    ),
  }
}

/**
 * Groups only some chart types have: shape, and for lines their area,
 * line, effect and points. Under a continuous color scale the marks keep
 * the data color, so fill, area and line offer nothing else.
 * @param props Actions and chart of the chart.
 * @param isScaled Whether a continuous color scale colors the marks.
 * @returns The groups of the chart type.
 */
function getChartTypeGroups(
  props: MarkGroupProps,
  isScaled: boolean,
): MarkGroups {
  const { actions, chart } = props
  const fillOptions = isScaled
    ? SCALED_MARK_PAINT_OPTIONS
    : MARK_FILL_PAINT_OPTIONS
  const { bar, line, pie, scatter } = chart.spec.appearance
  const sizeField = chart.spec.data.encoding.size
  switch (chart.type) {
    case 'bar':
      return {
        ...getFilledMarkGroups(props, 'bar', 'Bar', fillOptions),
        shape: (
          <Group title="Shape">
            <Row>
              <NumberControl
                icon={<UnfoldHorizontal size={14} />}
                label="Bar width"
                max={64}
                min={8}
                step={2}
                unit="px"
                value={bar.barWidth}
                onValueChange={(barWidth) => {
                  actions.setChartAppearance('bar', 'barWidth', barWidth)
                }}
              />
              <NumberControl
                icon={<SquareRoundCorner size={14} />}
                label="Corner radius"
                max={24}
                min={0}
                unit="px"
                value={bar.borderRadius}
                onValueChange={(borderRadius) => {
                  actions.setChartAppearance(
                    'bar',
                    'borderRadius',
                    borderRadius,
                  )
                }}
              />
            </Row>
          </Group>
        ),
      }
    case 'donut':
    case 'pie':
      return {
        ...getFilledMarkGroups(props, 'pie', 'Segment', fillOptions),
        shape:
          chart.type === 'donut' ? (
            <Group title="Shape">
              <Row>
                <NumberControl
                  icon={<Donut size={14} />}
                  label="Donut inner radius"
                  max={60}
                  min={20}
                  step={2}
                  unit="percent"
                  value={pie.innerRadius}
                  onValueChange={(innerRadius) => {
                    actions.setChartAppearance(
                      'pie',
                      'innerRadius',
                      innerRadius,
                    )
                  }}
                />
              </Row>
            </Group>
          ) : null,
      }
    case 'line':
      return {
        stroke: (
          <StrokeGroup
            label="Line"
            options={
              isScaled ? SCALED_MARK_PAINT_OPTIONS : MARK_LINE_PAINT_OPTIONS
            }
            title="Line"
            value={line.stroke}
            onChange={(stroke) => {
              actions.setChartAppearance('line', 'stroke', stroke)
            }}
          />
        ),
        effect: getEffectGroup('Line', line.effect, (effect) => {
          actions.setChartAppearance('line', 'effect', effect)
        }),
        fill: (
          <Group
            title="Area"
            visibility={{
              visible: line.areaFill,
              onChange: (areaFill) => {
                actions.setChartAppearance('line', 'areaFill', areaFill)
              },
            }}
          >
            <PaintRow
              label="Area fill"
              options={fillOptions}
              value={line.area}
              onChange={(area) => {
                actions.setChartAppearance('line', 'area', area)
              }}
            />
          </Group>
        ),
        points: (
          <Group
            title="Points"
            visibility={{
              visible: line.points !== 'off',
              onChange: (visible) => {
                actions.setChartAppearance(
                  'line',
                  'points',
                  visible ? 'auto' : 'off',
                )
              },
            }}
          >
            <Row>
              <SegmentedControl
                label="Line points"
                options={linePointsOptions}
                value={line.points}
                onValueChange={(points) => {
                  actions.setChartAppearance('line', 'points', points)
                }}
              />
            </Row>
          </Group>
        ),
        shape: (
          <Group title="Shape">
            <Row>
              <SegmentedControl
                label="Line curve"
                options={lineCurveOptions}
                value={line.smooth ? 'smooth' : 'straight'}
                onValueChange={(curve) => {
                  actions.setChartAppearance(
                    'line',
                    'smooth',
                    curve === 'smooth',
                  )
                }}
              />
            </Row>
          </Group>
        ),
      }
    case 'scatter':
      return {
        ...getFilledMarkGroups(props, 'scatter', 'Point', fillOptions),
        shape: (
          <Group title="Shape">
            <Row>
              <SegmentedControl
                iconOnly
                label="Scatter symbol"
                options={scatterSymbolOptions}
                value={scatter.symbol}
                onValueChange={(symbol) => {
                  actions.setChartAppearance('scatter', 'symbol', symbol)
                }}
              />
              {sizeField ? null : (
                <NumberControl
                  icon={<Scaling size={14} />}
                  label="Point size"
                  max={28}
                  min={4}
                  unit="px"
                  value={scatter.pointSize}
                  onValueChange={(pointSize) => {
                    actions.setChartAppearance(
                      'scatter',
                      'pointSize',
                      pointSize,
                    )
                  }}
                />
              )}
            </Row>
            {sizeField ? (
              <Row>
                <NumberControl
                  icon={<ArrowDownToLine size={14} />}
                  label="Smallest point size"
                  max={scatter.sizeRange.max}
                  min={2}
                  unit="px"
                  value={scatter.sizeRange.min}
                  onValueChange={(min) => {
                    actions.setChartAppearance('scatter', 'sizeRange', {
                      ...scatter.sizeRange,
                      min,
                    })
                  }}
                />
                <NumberControl
                  icon={<ArrowUpToLine size={14} />}
                  label="Largest point size"
                  max={60}
                  min={scatter.sizeRange.min}
                  unit="px"
                  value={scatter.sizeRange.max}
                  onValueChange={(max) => {
                    actions.setChartAppearance('scatter', 'sizeRange', {
                      ...scatter.sizeRange,
                      max,
                    })
                  }}
                />
              </Row>
            ) : null}
          </Group>
        ),
      }
  }
}

// ===== FUNCTION ==============================================================
/**
 * Fills the places of the marks element for the chart type, e.g. Shape
 * with width and radius for bars. Places a chart type does not have stay
 * empty and drop out of the panel; `MARK_GROUP_ORDER` sets the order. The
 * data labels and the tooltip are groups like the others, each with its
 * own subgroups.
 * @param formatProps Actions, chart and fields of the chart.
 * @returns The groups by place.
 */
export function getMarkGroups(formatProps: ChartFormatProps): MarkGroups {
  const { actions, chart, fields } = formatProps
  const { labels } = chart.spec.appearance
  const { tooltip } = chart.spec.interaction
  const isRadial = isRadialChartType(chart.type)
  const isScaled =
    getColorEncodingMode(chart.type, chart.spec.data.encoding, fields) ===
    'continuous'
  return {
    ...getChartTypeGroups(formatProps, isScaled),
    dataColor: <DataColorGroup {...formatProps} />,
    labels: (
      <DataLabelsGroup
        isRadial={isRadial}
        positions={getChartDefinition(chart.type).labelPositions}
        value={labels}
        onChange={(value) => actions.setAppearance('labels', value)}
      />
    ),
    tooltip: (
      <TooltipGroup
        appearance={chart.spec.appearance.tooltip}
        showTrigger={!isRadial}
        value={tooltip}
        onAppearanceChange={(value) => actions.setAppearance('tooltip', value)}
        onChange={(value) => actions.setInteraction('tooltip', value)}
      />
    ),
  }
}
