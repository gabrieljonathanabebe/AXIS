import {
  ChartLine,
  ChartSpline,
  CircleDot,
  CircleDotDashed,
  CircleOff,
} from 'lucide-react'

import type { GroupForm } from '@/shared/ui/form/Group'
import type { OptionItem } from '@/shared/ui/primitives/optionItem'

// ===== TYPES =================================================================
/** Course of a line between its points: straight or a smooth curve. */
export type LineCurve = 'straight' | 'smooth'

/**
 * Course and points of a line. `points` null shows them only while they
 * are few enough to read as points, not as a chain of beads.
 */
export type LineShape = { curve: LineCurve; points: boolean | null }

// ===== OPTIONS ===============================================================
/** The curves with their icons. */
const LINE_CURVE_OPTIONS: OptionItem<LineCurve>[] = [
  { icon: ChartLine, label: 'Straight', value: 'straight' },
  { icon: ChartSpline, label: 'Smooth', value: 'smooth' },
]

/** Whether a line shows its points: Auto, always or never. */
const LINE_POINTS_OPTIONS: OptionItem<boolean | null>[] = [
  { icon: CircleDotDashed, label: 'Auto', value: null },
  { icon: CircleDot, label: 'Always', value: true },
  { icon: CircleOff, label: 'Never', value: false },
]

// ===== FORM ==================================================================
/** Edits the shape of a line: its curve and its points, both a select. */
export const LINE_SHAPE_GROUP_FORM: GroupForm<LineShape> = {
  controls: {
    curve: { kind: 'select', label: 'Curve', options: LINE_CURVE_OPTIONS },
    points: { kind: 'select', label: 'Points', options: LINE_POINTS_OPTIONS },
  },
  rows: [['curve', 'points']],
}
