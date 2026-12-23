import type { LucideIcon } from 'lucide-react'
import type { NumberBounds } from '@/shared/ui/primitives/inputDraft'
import type { NumberUnit } from './numberUnits'

/**
 * Number with a unit and bounds, e.g. the width of a border in px. The
 * icon in front is the handle to scrub it; without one a neutral grip.
 */
export type NumberControlForm = NumberBounds & {
  icon?: LucideIcon
  kind: 'number'
  unit?: NumberUnit
}
