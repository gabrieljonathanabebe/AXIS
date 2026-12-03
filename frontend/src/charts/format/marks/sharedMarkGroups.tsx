import { isMarkEffect } from '@/shared/effect'
import { PAINT_TYPES } from '@/shared/paint'
import BorderGroup from '@/shared/ui/groups/BorderGroup'
import EffectsGroup from '@/shared/ui/groups/EffectsGroup'
import Group from '@/shared/ui/groups/Group'
import PaintRow from '@/shared/ui/rows/PaintRow'

import type { ReactNode } from 'react'
import type {
  ChartAppearanceSpec,
  ChartFormatProps,
  ChartMarkKey,
} from '@/charts/types'
import type { Effect, MarkEffect } from '@/shared/effect'
import type { Fill } from '@/shared/fill'
import type { PaintOptions } from '@/shared/paint'
import type { StrokeAppearance } from '@/shared/strokeStyle'

// ===== TYPES =================================================================
/** One place of the marks element, e.g. its fill. */
export type MarkGroupKey =
  | 'dataColor'
  | 'effect'
  | 'fill'
  | 'labels'
  | 'points'
  | 'shape'
  | 'stroke'
  | 'tooltip'

/** Groups by place; places a chart type does not have stay empty. */
export type MarkGroups = Partial<Record<MarkGroupKey, ReactNode>>

/**
 * What the groups of a chart type need: the chart, its actions and
 * whether a continuous color scale colors the marks.
 */
export type MarkGroupsProps = Pick<ChartFormatProps, 'actions' | 'chart'> & {
  isScaled: boolean
}

/** Parts of a filled shape with a border. */
type FilledMark = { border: StrokeAppearance; effect: Effect; fill: Fill }

/** Marks that are filled shapes with a border, e.g. bars; a line is not. */
type FilledMarkKey = {
  [TKey in ChartMarkKey]: ChartAppearanceSpec[TKey] extends FilledMark
    ? TKey
    : never
}[ChartMarkKey]

// ===== CONSTANTS =============================================================
/**
 * Fill of a mark or the area of a line: every type, always in the data
 * color, which the group Data color sets; a gradient fades it.
 */
const MARK_FILL_PAINT_OPTIONS: PaintOptions = {
  colors: 'data',
  types: PAINT_TYPES,
}

/**
 * Marks under a continuous color scale: only the data color, which the
 * visual map of the scale sets per mark.
 */
export const SCALED_MARK_PAINT_OPTIONS: PaintOptions = {
  colors: 'data',
  types: ['solid'],
}

/** Effect kinds of a mark: ECharts draws one blurred shadow per mark. */
const MARK_EFFECT_KINDS: MarkEffect['kind'][] = ['glow', 'shadow']

/** Strongest blur of a mark effect; wider blurs wash out and cost time. */
const MAX_MARK_EFFECT_BLUR = 40

// ===== FUNCTIONS =============================================================
/**
 * Colors and types the fill of a mark or the area of a line allows.
 * @param isScaled Whether a continuous color scale colors the marks.
 * @returns Only the data color under a scale, else every type.
 */
export function getFillPaintOptions(isScaled: boolean): PaintOptions {
  return isScaled ? SCALED_MARK_PAINT_OPTIONS : MARK_FILL_PAINT_OPTIONS
}

/**
 * Effect group of one mark: without an effect only the plus in its
 * heading, which adds a glow, else the row of the effect. A mark has one
 * effect, so the group sees it as a list of none or one.
 * @param label Name of the mark for screen readers, e.g. "Bar".
 * @param effect Effect of the mark.
 * @param onChange Saves the changed effect.
 * @returns The effect group.
 */
export function getEffectGroup(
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
 * @param props Chart, its actions and whether a color scale colors it.
 * @param mark Appearance key of the mark.
 * @param label Name of the mark for screen readers, e.g. "Bar".
 * @returns The fill, stroke and effect groups.
 */
export function getFilledMarkGroups(
  { actions, chart, isScaled }: MarkGroupsProps,
  mark: FilledMarkKey,
  label: string,
): MarkGroups {
  const { border, effect, fill } = chart.spec.appearance[mark]
  return {
    fill: (
      <Group title="Fill">
        <PaintRow
          label={`${label} fill`}
          options={getFillPaintOptions(isScaled)}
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
