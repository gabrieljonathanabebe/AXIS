import {
  BarLabelInside,
  BarLabelTop,
  PointLabelInside,
  PointLabelRight,
  PointLabelTop,
  SliceLabelInside,
  SliceLabelOutside,
} from '@/charts/chartIcons'
import { NUMBER_FORMAT_GROUP_FORM } from '@/shared/blocks/numberFormat'
import { TEXT_STYLE_GROUP_FORM } from '@/shared/blocks/textStyle'

import type { ChartFormContext } from '@/charts/chartDefinition'
import type {
  ChartMark,
  DataLabelPlacement,
} from '@/charts/chartTypeDefinitions'
import type { NumberFormat } from '@/shared/blocks/numberFormat'
import type { TextStyle } from '@/shared/blocks/textStyle'
import type { GroupForm } from '@/shared/ui/form/Group'
import type { OptionItem } from '@/shared/ui/primitives/optionItem'

// ===== TYPES =================================================================
/**
 * The values written on the marks. `placement` null takes the first
 * placement of the chart type.
 */
export type DataLabels = {
  numberFormat: NumberFormat
  placement: DataLabelPlacement | null
  textStyle: TextStyle
  visible: boolean
}

// ===== OPTIONS ===============================================================
/** Placements next to a point, e.g. of a line or a scatter chart. */
const POINT_PLACEMENT_OPTIONS: OptionItem<DataLabelPlacement>[] = [
  { icon: PointLabelTop, label: 'Top', value: 'top' },
  { icon: PointLabelRight, label: 'Right', value: 'right' },
  { icon: PointLabelInside, label: 'Inside', value: 'inside' },
]

/** The placements of each mark with its icons; `right` is outside a slice. */
const PLACEMENT_OPTIONS: Record<ChartMark, OptionItem<DataLabelPlacement>[]> = {
  bar: [
    { icon: BarLabelTop, label: 'Top', value: 'top' },
    { icon: BarLabelInside, label: 'Inside', value: 'inside' },
  ],
  line: POINT_PLACEMENT_OPTIONS,
  point: POINT_PLACEMENT_OPTIONS,
  slice: [
    { icon: SliceLabelOutside, label: 'Outside', value: 'right' },
    { icon: SliceLabelInside, label: 'Inside', value: 'inside' },
  ],
}

// ===== FORM ==================================================================
/**
 * Edits the data labels: where they sit, how their text looks, then how
 * numbers show; labels on slices show names, so they have no numbers.
 */
export const DATA_LABELS_GROUP_FORM: GroupForm<DataLabels, ChartFormContext> = {
  controls: {
    numberFormat: {
      form: NUMBER_FORMAT_GROUP_FORM,
      kind: 'group',
      when: ({ type }) => type.coordinates === 'cartesian',
    },
    placement: {
      kind: 'select',
      label: 'Placement',
      options: ({ setup: { type } }) => [
        { label: 'Auto', value: null },
        ...PLACEMENT_OPTIONS[type.mark].filter(({ value }) =>
          type.dataLabelPlacements.includes(value),
        ),
      ],
    },
    textStyle: { form: TEXT_STYLE_GROUP_FORM, kind: 'group' },
  },
  eye: 'visible',
  rows: [['placement'], ['textStyle'], ['numberFormat']],
}
