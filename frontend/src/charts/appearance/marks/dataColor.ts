import { ArrowDownToLine, ArrowUpToLine } from 'lucide-react'

import { getPaletteKey, PALETTE_OPTIONS } from './paletteOptions'
import PalettePreview from './PalettePreview'

import type { ChartFormContext } from '@/charts/chartDefinition'
import type { Color } from '@/shared/blocks/color'
import type { GradientStop } from '@/shared/blocks/paint'
import type { GroupForm } from '@/shared/ui/form/Group'

// ===== TYPES =================================================================
/**
 * Gradient of a measure from its minimum to its maximum; a bound of null
 * comes from the data.
 */
type DataColorScale = {
  max: number | null
  min: number | null
  stops: GradientStop[]
}

/**
 * Data color of the marks, one part per way the setup colors them: one
 * color without a color field, a palette for categories and a scale for
 * a measure. Which one counts says `colorMode`; the others keep their
 * values. `single` with hex null is the first color of the palette,
 * `palette` null that of the style.
 */
export type DataColor = {
  palette: string[] | null
  scale: DataColorScale
  single: Color
}

// ===== FORM ==================================================================
/** Edits the scale: its stops, then where it starts and ends. */
const DATA_COLOR_SCALE_GROUP_FORM: GroupForm<DataColorScale> = {
  controls: {
    max: { icon: ArrowUpToLine, kind: 'number', label: 'Max' },
    min: { icon: ArrowDownToLine, kind: 'number', label: 'Min' },
    stops: { kind: 'stops', label: 'Stops' },
  },
  rows: [['stops'], ['min', 'max']],
}

/** Edits the data color; only the part the setup reads shows. */
export const DATA_COLOR_GROUP_FORM: GroupForm<DataColor, ChartFormContext> = {
  controls: {
    palette: {
      Preview: PalettePreview,
      getKey: getPaletteKey,
      kind: 'select',
      label: 'Palette',
      options: PALETTE_OPTIONS,
      when: ({ data }) => data.colorMode === 'categorical',
    },
    scale: {
      form: DATA_COLOR_SCALE_GROUP_FORM,
      kind: 'group',
      when: ({ data }) => data.colorMode === 'continuous',
    },
    single: {
      kind: 'color',
      label: 'Color',
      when: ({ data }) => data.colorMode === 'constant',
    },
  },
  rows: [['single'], ['palette'], ['scale']],
}
