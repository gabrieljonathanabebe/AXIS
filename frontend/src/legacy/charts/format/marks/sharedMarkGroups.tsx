import { isMarkEffect } from '@/legacy/shared/effect'
import { PAINT_TYPES } from '@/legacy/shared/paint'
import EffectsGroup from '@/legacy/shared/ui/groups/EffectsGroup'
import Group from '@/legacy/shared/ui/groups/Group'
import PaintRow from '@/legacy/shared/ui/rows/PaintRow'

import type { ReactNode } from 'react'
import type { ChartFormatProps } from '@/legacy/charts/types'
import type { Effect, MarkEffect } from '@/legacy/shared/effect'
import type { Fill } from '@/legacy/shared/fill'
import type { PaintOptions } from '@/legacy/shared/paint'
import type { Part } from '@/legacy/shared/ui/groups/createParts'
import type { GroupHeadProps } from '@/legacy/shared/ui/groups/Group'

// ===== TYPES =================================================================
/** One place of the marks element, e.g. its fill. */
export type MarkGroupKey =
  | 'dataColor'
  | 'dataLabels'
  | 'effect'
  | 'fill'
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
 * Fill group of a mark or the area of a line, always in the data color;
 * under a continuous color scale only solid.
 * @param part Name of the mark, its fill and handler, e.g. `part('fill')`.
 * @param isScaled Whether a continuous color scale colors the marks.
 * @param head Other title and eye, e.g. for the area of a line.
 * @returns The fill group.
 */
export function getFillGroup(
  { label, value, onChange }: Part<Fill>,
  isScaled: boolean,
  head: Pick<GroupHeadProps, 'title' | 'visibility'> = {},
): ReactNode {
  return (
    <Group title={head.title ?? 'Fill'} visibility={head.visibility}>
      <PaintRow
        label={`${label} fill`}
        options={isScaled ? SCALED_MARK_PAINT_OPTIONS : MARK_FILL_PAINT_OPTIONS}
        value={value}
        onChange={onChange}
      />
    </Group>
  )
}

/**
 * Effect group of one mark: without an effect only the plus in its
 * heading, which adds a glow, else the row of the effect. A mark has one
 * effect, so the group sees it as a list of none or one.
 * @param part Name of the mark, its effect and handler.
 * @returns The effect group.
 */
export function getEffectGroup({
  label,
  value,
  onChange,
}: Part<Effect>): ReactNode {
  return (
    <EffectsGroup
      kinds={MARK_EFFECT_KINDS}
      label={label}
      max={1}
      maxBlur={MAX_MARK_EFFECT_BLUR}
      title="Effect"
      value={value.kind === 'none' ? [] : [value]}
      onChange={(effects) => {
        onChange(effects.find(isMarkEffect) ?? { kind: 'none' })
      }}
    />
  )
}
