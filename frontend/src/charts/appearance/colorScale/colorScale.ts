import { Blend, UnfoldHorizontal, UnfoldVertical } from 'lucide-react'

import { createAxisLabelsGroupForm } from '@/charts/appearance/axes/axisLabels'
import { ANCHOR_CONTROL_FORM } from '@/shared/blocks/anchor'
import { SHAPE_GROUP_FORM } from '@/shared/blocks/shape'
import { STROKE_GROUP_FORM } from '@/shared/blocks/stroke'
import { TITLE_GROUP_FORM } from '@/shared/blocks/title'

import type { AxisLabels } from '@/charts/appearance/axes/axisLabels'
import type { ChartFormContext } from '@/charts/chartDefinition'
import type { Anchor } from '@/shared/blocks/anchor'
import type { Shape } from '@/shared/blocks/shape'
import type { Stroke } from '@/shared/blocks/stroke'
import type { Title } from '@/shared/blocks/title'
import type { GroupForm } from '@/shared/ui/form/Group'
import type { SectionForm } from '@/shared/ui/form/Section'

// ===== TYPES =================================================================
/** Size of the bar of the scale along its side and across it, in px. */
type ColorScaleSize = { length: number; thickness: number }

/**
 * The scale next to a chart colored by a measure, built like an axis;
 * its colors and range belong to the data color of the marks.
 */
export type ColorScaleAppearance = {
  anchor: Anchor | null
  border: Stroke
  labels: AxisLabels
  shape: Shape
  size: ColorScaleSize
  ticks: Stroke
  title: Title
  visible: boolean
}

// ===== FORM ==================================================================
/** Edits the size of the bar in one row. */
const COLOR_SCALE_SIZE_GROUP_FORM: GroupForm<ColorScaleSize> = {
  controls: {
    length: {
      icon: UnfoldHorizontal,
      kind: 'number',
      label: 'Length',
      max: 480,
      min: 40,
      step: 10,
      unit: 'px',
    },
    thickness: {
      icon: UnfoldVertical,
      kind: 'number',
      label: 'Thickness',
      max: 48,
      min: 4,
      unit: 'px',
    },
  },
  rows: [['length', 'thickness']],
}

/**
 * Edits the color scale; it shows only while a measure colors the marks.
 * Its corner radius and border are those of the bar.
 */
export const COLOR_SCALE_SECTION_FORM: SectionForm<
  ColorScaleAppearance,
  ChartFormContext,
  'colorScale'
> = {
  eye: 'visible',
  groups: [
    {
      form: {
        controls: {
          anchor: ANCHOR_CONTROL_FORM,
          size: { form: COLOR_SCALE_SIZE_GROUP_FORM, kind: 'group' },
        },
        rows: [['anchor'], ['size']],
      },
      title: 'Layout',
    },
    { form: SHAPE_GROUP_FORM, key: 'shape', title: 'Corner radius' },
    { form: STROKE_GROUP_FORM, key: 'border', title: 'Border' },
    { form: TITLE_GROUP_FORM, key: 'title', title: 'Title' },
    {
      form: createAxisLabelsGroupForm('color'),
      key: 'labels',
      title: 'Labels',
    },
    {
      form: STROKE_GROUP_FORM,
      key: 'ticks',
      limits: { width: { max: 4 } },
      title: 'Ticks',
    },
  ],
  icon: Blend,
  key: 'colorScale',
  title: 'Color scale',
  when: ({ data }) => data.colorMode === 'continuous',
}
