import { createLucideIcon } from 'lucide-react'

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
 * Draws the icon of a line style in the look of Lucide; all of them run
 * from edge to edge at the same height, so they read as one row.
 * @param name Name of the icon.
 * @param path Dashes of the line, as an SVG path.
 * @returns The icon.
 */
function createLineIcon(name: string, path: string) {
  return createLucideIcon(name, [['path', { d: path, key: name }]])
}

/** The line styles with their icons. */
export const LINE_STYLE_OPTIONS: OptionItem<LineStyle>[] = [
  {
    icon: createLineIcon('line-solid', 'M3 12h18'),
    label: 'Solid',
    value: 'solid',
  },
  {
    icon: createLineIcon('line-dashed', 'M3 12h4M10 12h4M17 12h4'),
    label: 'Dashed',
    value: 'dashed',
  },
  {
    icon: createLineIcon(
      'line-dotted',
      'M3 12h.01M9 12h.01M15 12h.01M21 12h.01',
    ),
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
    width: { kind: 'number', label: 'Width', max: 8, min: 1, unit: 'px' },
  },
  eye: 'visible',
  rows: [['width', 'lineStyle'], ['paint']],
}
