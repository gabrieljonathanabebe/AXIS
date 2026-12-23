import { List, Minus, Scaling } from 'lucide-react'

import { POINT_SYMBOL_OPTIONS } from '@/charts/appearance/marks/pointShape'
import { ANCHOR_CONTROL_FORM } from '@/shared/blocks/anchor'
import { SPACING_GROUP_FORM } from '@/shared/blocks/spacing'
import { SURFACE_GROUP_ENTRIES } from '@/shared/blocks/surface'
import { TEXT_STYLE_GROUP_FORM } from '@/shared/blocks/textStyle'

import type { PointSymbol } from '@/charts/appearance/marks/pointShape'
import type { ChartFormContext } from '@/charts/chartDefinition'
import type { Anchor } from '@/shared/blocks/anchor'
import type { Spacing } from '@/shared/blocks/spacing'
import type { Surface } from '@/shared/blocks/surface'
import type { TextStyle } from '@/shared/blocks/textStyle'
import type { GroupForm } from '@/shared/ui/form/Group'
import type { SectionForm } from '@/shared/ui/form/Section'
import type { OptionItem } from '@/shared/ui/primitives/optionItem'

// ===== TYPES =================================================================
/** Symbol of an entry: that of a point, or a line. */
export type LegendSymbol = PointSymbol | 'line'

/** The entries of a legend: their symbol, null from the marks, and size. */
type LegendItems = { size: number; symbol: LegendSymbol | null }

/**
 * The legend of a chart on its own surface. `anchor` null lets the type
 * decide; too many entries scroll, a hidden one takes the inactive color
 * of the style.
 */
export type LegendAppearance = Surface & {
  anchor: Anchor | null
  items: LegendItems
  spacing: Spacing
  textStyle: TextStyle
  visible: boolean
}

// ===== OPTIONS ===============================================================
/** The symbols of the entries, Auto first. */
const LEGEND_SYMBOL_OPTIONS: OptionItem<LegendSymbol | null>[] = [
  { label: 'Auto', value: null },
  ...POINT_SYMBOL_OPTIONS,
  { icon: Minus, label: 'Line', value: 'line' },
]

// ===== FORM ==================================================================
/** Edits the entries in one row: their symbol and size. */
const LEGEND_ITEMS_GROUP_FORM: GroupForm<LegendItems> = {
  controls: {
    size: {
      icon: Scaling,
      kind: 'number',
      label: 'Size',
      max: 24,
      min: 8,
      unit: 'px',
    },
    symbol: { kind: 'select', label: 'Symbol', options: LEGEND_SYMBOL_OPTIONS },
  },
  rows: [['symbol', 'size']],
}

/** Edits the legend; it shows only while categories color the marks. */
export const LEGEND_SECTION_FORM: SectionForm<
  LegendAppearance,
  ChartFormContext
> = {
  eye: 'visible',
  groups: [
    {
      form: {
        controls: {
          anchor: ANCHOR_CONTROL_FORM,
          spacing: { form: SPACING_GROUP_FORM, kind: 'group' },
        },
        rows: [['anchor'], ['spacing']],
      },
      limits: { spacing: { gap: { max: 40 } } },
      title: 'Layout',
    },
    ...SURFACE_GROUP_ENTRIES,
    { form: TEXT_STYLE_GROUP_FORM, key: 'textStyle', title: 'Text' },
    { form: LEGEND_ITEMS_GROUP_FORM, key: 'items', title: 'Items' },
  ],
  icon: List,
  key: 'legend',
  title: 'Legend',
  when: ({ data }) => data.colorMode === 'categorical',
}
