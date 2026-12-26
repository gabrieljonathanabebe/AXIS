import { Ruler } from 'lucide-react'

import { createDateFormatControlForm } from '@/shared/blocks/dateFormat'
import { NUMBER_FORMAT_GROUP_FORM } from '@/shared/blocks/numberFormat'
import { TEXT_STYLE_GROUP_FORM } from '@/shared/blocks/textStyle'

import type { ChartFormContext } from '@/charts/chartDefinition'
import type { ResolvedChartData } from '@/charts/data/resolveChartData'
import type { DateFormat } from '@/shared/blocks/dateFormat'
import type { NumberFormat } from '@/shared/blocks/numberFormat'
import type { TextStyle } from '@/shared/blocks/textStyle'
import type { GroupForm } from '@/shared/ui/form/Group'

// ===== TYPES =================================================================
/** Where labels stand: at an axis or at the color scale. */
export type LabelPlace = 'x' | 'y' | 'color'

/** What labels show: numbers, dates or the names of categories. */
type LabelValues = 'number' | 'date' | 'category'

/**
 * The labels of an axis or of the color scale. Which format counts
 * follows from the field: numbers, dates or neither for categories.
 * `tickCount` null leaves the count to ECharts.
 */
export type AxisLabels = {
  dateFormat: DateFormat
  numberFormat: NumberFormat
  rotation: number
  textStyle: TextStyle
  tickCount: number | null
  visible: boolean
}

// ===== FUNCTIONS =============================================================
/**
 * Tells what the labels of a place show. The value axis of an aggregated
 * chart shows numbers even without a field, e.g. a count.
 * @param place Axis or color scale.
 * @param data Resolved data of the chart.
 * @returns Numbers, dates or categories.
 */
export function getLabelValues(
  place: LabelPlace,
  data: ResolvedChartData,
): LabelValues {
  if (place === 'y' && data.aggregation !== null) {
    return 'number'
  }
  const role = data.fields[place]?.semantic_role
  if (role === 'measure') {
    return 'number'
  }
  return role === 'temporal' ? 'date' : 'category'
}

// ===== FORM ==================================================================
/**
 * Creates the form of the labels of one place: the number format shows
 * only for numbers, the date format only for dates; the tick count is
 * dimmed for categories.
 * @param place Axis or color scale whose field the labels show.
 * @returns The form, e.g. for the labels of the X axis.
 */
export function createAxisLabelsGroupForm(
  place: LabelPlace,
): GroupForm<AxisLabels, ChartFormContext> {
  /**
   * Shows a control only while the labels show these values.
   * @param values Numbers or dates.
   * @returns The condition of the control.
   */
  function whenShows(values: LabelValues) {
    return (setup: ChartFormContext['setup']): boolean => {
      return getLabelValues(place, setup.data) === values
    }
  }

  return {
    controls: {
      dateFormat: {
        ...createDateFormatControlForm<ChartFormContext>(({ setup }) => {
          return place === 'x' ? setup.data.timeGrain : null
        }),
        when: whenShows('date'),
      },
      numberFormat: {
        form: NUMBER_FORMAT_GROUP_FORM,
        kind: 'group',
        when: whenShows('number'),
      },
      rotation: { kind: 'number', label: 'Rotation', unit: 'degree' },
      textStyle: { form: TEXT_STYLE_GROUP_FORM, kind: 'group' },
      tickCount: {
        enabled: (_labels, { setup }) => {
          return getLabelValues(place, setup.data) !== 'category'
        },
        icon: Ruler,
        kind: 'number',
        label: 'Tick count',
        max: 20,
        min: 2,
      },
    },
    eye: 'visible',
    rows: [
      ['rotation', 'tickCount'],
      ['textStyle'],
      ['numberFormat'],
      ['dateFormat'],
    ],
  }
}
