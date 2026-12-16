import type { NumberUnit } from './numberUnits'

/** Number on a scale with two ends, e.g. the blur of a material. */
export type SliderControlForm = {
  kind: 'slider'
  max: number
  min: number
  step?: number
  unit?: NumberUnit
}
