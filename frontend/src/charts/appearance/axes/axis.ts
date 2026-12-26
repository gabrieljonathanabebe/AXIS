import {
  ArrowDownToLine,
  ArrowUpToLine,
  MoveHorizontal,
  MoveVertical,
} from 'lucide-react'

import { STROKE_GROUP_FORM } from '@/shared/blocks/stroke'
import { TITLE_GROUP_FORM } from '@/shared/blocks/title'
import { createAxisLabelsGroupForm, getLabelValues } from './axisLabels'

import type { ChartFormContext } from '@/charts/chartDefinition'
import type { Stroke } from '@/shared/blocks/stroke'
import type { Title } from '@/shared/blocks/title'
import type { GroupForm } from '@/shared/ui/form/Group'
import type { SectionForm } from '@/shared/ui/form/Section'
import type { AxisLabels } from './axisLabels'

// ===== TYPES =================================================================
/** Bounds of the values of an axis; null comes from the data. */
type AxisRange = { max: number | null; min: number | null }

/** How an axis of a cartesian chart looks; X and Y share it. */
export type AxisAppearance = {
  gridLines: Stroke
  labels: AxisLabels
  line: Stroke
  range: AxisRange
  title: Title
  visible: boolean
}

// ===== FORM ==================================================================
/** Edits the range of an axis in one row. */
const AXIS_RANGE_GROUP_FORM: GroupForm<AxisRange> = {
  controls: {
    max: { icon: ArrowUpToLine, kind: 'number', label: 'Max' },
    min: { icon: ArrowDownToLine, kind: 'number', label: 'Min' },
  },
  rows: [['min', 'max']],
}

/**
 * Creates the section of an axis; only cartesian charts have axes, and
 * only an axis of numbers has a range.
 * @param axis X or Y.
 * @returns The section, e.g. X axis.
 */
export function createAxisSectionForm(
  axis: 'x' | 'y',
): SectionForm<AxisAppearance, ChartFormContext, 'xAxis' | 'yAxis'> {
  const isX = axis === 'x'
  return {
    eye: 'visible',
    groups: [
      { form: TITLE_GROUP_FORM, key: 'title', title: 'Title' },
      {
        form: createAxisLabelsGroupForm(axis),
        key: 'labels',
        title: 'Labels',
      },
      {
        form: STROKE_GROUP_FORM,
        key: 'line',
        limits: { width: { max: 4 } },
        title: 'Line',
      },
      {
        form: STROKE_GROUP_FORM,
        key: 'gridLines',
        limits: { width: { max: 4 } },
        title: 'Gridlines',
      },
      {
        form: AXIS_RANGE_GROUP_FORM,
        key: 'range',
        title: 'Range',
        when: (setup) => getLabelValues(axis, setup.data) === 'number',
      },
    ],
    icon: isX ? MoveHorizontal : MoveVertical,
    key: isX ? 'xAxis' : 'yAxis',
    title: isX ? 'X axis' : 'Y axis',
    when: ({ type }) => type.coordinates === 'cartesian',
  }
}
