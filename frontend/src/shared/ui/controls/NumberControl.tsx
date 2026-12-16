import type { NumberBounds } from '@/shared/ui/primitives/inputDraft'
import type { NumberUnit } from './numberUnits'

/** Number with a unit and bounds, e.g. the width of a border in px. */
export type NumberControlForm = NumberBounds & {
  kind: 'number'
  unit?: NumberUnit
}
