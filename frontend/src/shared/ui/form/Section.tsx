import type { LucideIcon } from 'lucide-react'
import type { AnyFormContext } from './Control'
import type { BooleanKeyOf, GroupEntry } from './Group'

/**
 * Describes one section of the format tab, e.g. the legend: its groups in
 * the order they stand in, its icon in the row of parts, and the eye in
 * its head if it has one.
 */
export type SectionForm<
  T,
  TContext extends AnyFormContext = AnyFormContext,
  TKey extends string = string,
> = {
  eye?: BooleanKeyOf<T>
  groups: GroupEntry<T, TContext>[]
  icon: LucideIcon
  key: TKey
  title: string
  when?: (setup: TContext['setup']) => boolean
}
