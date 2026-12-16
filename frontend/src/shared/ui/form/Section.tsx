import type { AnyFormContext } from './Control'
import type { BooleanKeyOf, GroupEntry } from './Group'

/**
 * Describes one section of the format tab, e.g. the legend: its groups in
 * the order they stand in, and the eye in its head if it has one.
 */
export type SectionForm<T, TContext extends AnyFormContext = AnyFormContext> = {
  eye?: BooleanKeyOf<T>
  groups: GroupEntry<T, TContext>[]
  key: string
  title: string
  when?: (setup: TContext['setup']) => boolean
}
