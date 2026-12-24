import type { LucideIcon } from 'lucide-react'
import type { NumberUnit } from './numberUnits'

/**
 * Number on a scale with two ends, e.g. the blur of a material. The icon
 * in front only marks the field; the track is what is dragged.
 */
export type SliderControlForm = {
  icon?: LucideIcon
  kind: 'slider'
  max: number
  min: number
  step?: number
  unit?: NumberUnit
}
