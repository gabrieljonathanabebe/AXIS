import { Shapes } from 'lucide-react'

import { FILL_GROUP_FORM } from '@/shared/blocks/fill'
import { MARK_EFFECT_GROUP_FORM } from '@/shared/blocks/markEffect'
import { STROKE_GROUP_FORM } from '@/shared/blocks/stroke'
import { BAR_SHAPE_GROUP_FORM } from './barShape'
import { DATA_COLOR_GROUP_FORM } from './dataColor'
import { DATA_LABELS_GROUP_FORM } from './dataLabels'
import { LINE_SHAPE_GROUP_FORM } from './lineShape'
import { POINT_SHAPE_GROUP_FORM } from './pointShape'
import { SLICE_SHAPE_GROUP_FORM } from './sliceShape'

import type { ChartFormContext } from '@/charts/chartDefinition'
import type { ChartMark } from '@/charts/chartTypeDefinitions'
import type { Fill } from '@/shared/blocks/fill'
import type { MarkEffect } from '@/shared/blocks/markEffect'
import type { Stroke } from '@/shared/blocks/stroke'
import type { SectionForm } from '@/shared/ui/form/Section'
import type { BarShape } from './barShape'
import type { DataColor } from './dataColor'
import type { DataLabels } from './dataLabels'
import type { LineShape } from './lineShape'
import type { PointShape } from './pointShape'
import type { SliceShape } from './sliceShape'

// ===== TYPES =================================================================
/**
 * How the marks of a chart look. Every mark reads only its blocks
 * (`MARK_KEYS`); the others keep their values when the type changes.
 */
export type MarksAppearance = {
  area: Fill
  barShape: BarShape
  border: Stroke
  color: DataColor
  effect: MarkEffect
  fill: Fill
  labels: DataLabels
  line: Stroke
  lineShape: LineShape
  pointShape: PointShape
  sliceShape: SliceShape
}

// ===== CONSTANTS =============================================================
/**
 * The blocks each mark reads, each one whole or not at all; a slice reads
 * its shape only with a hole.
 */
export const MARK_KEYS: Record<ChartMark, (keyof MarksAppearance)[]> = {
  bar: ['color', 'fill', 'border', 'effect', 'barShape', 'labels'],
  line: ['color', 'line', 'area', 'effect', 'lineShape', 'labels'],
  point: ['color', 'fill', 'border', 'effect', 'pointShape', 'labels'],
  slice: ['color', 'fill', 'border', 'effect', 'sliceShape', 'labels'],
}

// ===== HELPERS ===============================================================
/**
 * Shows a group only for marks that read its block, e.g. Area for a line.
 * @param key Block of the group.
 * @returns The condition of the group.
 */
function whenMarkReads(key: keyof MarksAppearance) {
  return ({ type }: ChartFormContext['setup']): boolean => {
    return MARK_KEYS[type.mark].includes(key)
  }
}

// ===== FORM ==================================================================
/** Edits the marks; each mark sees only the groups of its blocks. */
export const MARKS_SECTION_FORM: SectionForm<
  MarksAppearance,
  ChartFormContext,
  'marks'
> = {
  groups: [
    {
      form: DATA_COLOR_GROUP_FORM,
      key: 'color',
      title: 'Color',
      when: whenMarkReads('color'),
    },
    {
      form: BAR_SHAPE_GROUP_FORM,
      key: 'barShape',
      title: 'Shape',
      when: whenMarkReads('barShape'),
    },
    {
      form: LINE_SHAPE_GROUP_FORM,
      key: 'lineShape',
      title: 'Shape',
      when: whenMarkReads('lineShape'),
    },
    {
      form: POINT_SHAPE_GROUP_FORM,
      key: 'pointShape',
      title: 'Shape',
      when: whenMarkReads('pointShape'),
    },
    {
      form: SLICE_SHAPE_GROUP_FORM,
      key: 'sliceShape',
      title: 'Inner radius',
      when: (setup) => setup.type.hasHole && whenMarkReads('sliceShape')(setup),
    },
    {
      form: FILL_GROUP_FORM,
      key: 'fill',
      title: 'Fill',
      when: whenMarkReads('fill'),
    },
    {
      form: STROKE_GROUP_FORM,
      key: 'line',
      title: 'Line',
      when: whenMarkReads('line'),
    },
    {
      form: FILL_GROUP_FORM,
      key: 'area',
      title: 'Area',
      when: whenMarkReads('area'),
    },
    {
      form: STROKE_GROUP_FORM,
      key: 'border',
      title: 'Border',
      when: whenMarkReads('border'),
    },
    {
      form: MARK_EFFECT_GROUP_FORM,
      key: 'effect',
      title: 'Effect',
      when: whenMarkReads('effect'),
    },
    {
      form: DATA_LABELS_GROUP_FORM,
      key: 'labels',
      title: 'Labels',
      when: whenMarkReads('labels'),
    },
  ],
  icon: Shapes,
  key: 'marks',
  title: 'Marks',
}
