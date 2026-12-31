import { createParts, getBlock } from './createParts'
import FormHead from './FormHead'
import Group from './Group'

import type { LucideIcon } from 'lucide-react'
import type { AnyFormContext } from './Control'
import type { Part } from './createParts'
import type { AnyGroupForm, AnyLimits, BooleanKeyOf, GroupEntry } from './Group'

// ===== TYPES =================================================================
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

/** Reads bounds that depend on the value; a method, so any form fits. */
type GetLimits = {
  getLimits(value: unknown, context: unknown): AnyLimits
}['getLimits']

/** What the components read of any entry of a section. */
type AnyGroupEntry = {
  form: AnyGroupForm
  key?: string
  limits?: AnyLimits | GetLimits
  title: string
  when?(setup: unknown): boolean
}

/** What the components read of any section. */
export type AnySectionForm = {
  eye?: string
  groups: AnyGroupEntry[]
  icon: LucideIcon
  key: string
  title: string
  when?(setup: unknown): boolean
}

type SectionProps = {
  context: AnyFormContext
  form: AnySectionForm
  part: Part
}

// ===== COMPONENT =============================================================
/**
 * One section of the format tab: its name with the eye, then its groups. A
 * hidden section keeps them, dimmed and out of reach. If it is just one
 * block, its rows stand right below the name.
 * @param props Form, value and what the form reads around it.
 */
function Section({ context, form, part }: SectionProps) {
  const { eye, groups, title } = form
  const block = getBlock(part)
  const getPart = createParts(part)
  const isOneBlock = groups.length === 1 && !groups[0].key
  return (
    <section aria-label={title} className="section">
      <FormHead
        eye={eye ? getPart(eye) : undefined}
        level="section"
        title={title}
      />
      <div className="section-groups" inert={eye !== undefined && !block[eye]}>
        {groups
          .filter(({ when }) => when?.(context.setup) ?? true)
          .map(({ form, key, limits, title }) => (
            <Group
              context={context}
              form={form}
              limits={
                typeof limits === 'function' ? limits(block, context) : limits
              }
              part={key ? getPart(key) : part}
              title={isOneBlock ? undefined : title}
              key={key ?? title}
            />
          ))}
      </div>
    </section>
  )
}

export default Section
