import { Equal } from 'lucide-react'

import { createPathIcon } from '@/shared/pathIcons'

import type { GroupForm } from '@/shared/ui/form/Group'
import type { OptionItem } from '@/shared/ui/primitives/optionItem'
import type { Paint } from './paint'

// ===== TYPES =================================================================
/** How a line is dashed; ECharts and CSS both know these values. */
export type LineStyle = 'solid' | 'dashed' | 'dotted'

/**
 * A line or an outline, e.g. the border of a container or the gridlines
 * of an axis. The eye hides it and keeps its values.
 */
export type Stroke = {
  lineStyle: LineStyle
  paint: Paint
  visible: boolean
  width: number
}

// ===== OPTIONS ===============================================================
/**
 * The line styles with their icons; each runs from edge to edge at the
 * same height, so they read as one row. Few thick parts stay apart at 14 px.
 */
export const LINE_STYLE_OPTIONS: OptionItem<LineStyle>[] = [
  {
    icon: createPathIcon('line-solid', 'M2 12h20', 3),
    label: 'Solid',
    value: 'solid',
  },
  {
    icon: createPathIcon('line-dashed', 'M2 12h7M15 12h7', 3),
    label: 'Dashed',
    value: 'dashed',
  },
  {
    icon: createPathIcon('line-dotted', 'M3 12h.01M12 12h.01M21 12h.01', 4),
    label: 'Dotted',
    value: 'dotted',
  },
]

// ===== FORM ==================================================================
/** Edits a stroke; a shown one is at least 1 px wide. */
export const STROKE_GROUP_FORM: GroupForm<Stroke> = {
  controls: {
    lineStyle: {
      kind: 'segmented',
      label: 'Style',
      options: LINE_STYLE_OPTIONS,
    },
    paint: { kind: 'paint', label: 'Paint' },
    width: {
      icon: Equal,
      kind: 'number',
      label: 'Width',
      max: 8,
      min: 1,
      unit: 'px',
    },
  },
  eye: 'visible',
  rows: [['width', 'lineStyle'], ['paint']],
}
