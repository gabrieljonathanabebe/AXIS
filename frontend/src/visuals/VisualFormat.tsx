import { getBlock } from '@/shared/ui/form/createParts'
import Section from '@/shared/ui/form/Section'
import Tabs from '@/shared/ui/primitives/Tabs'
import { getVisualSections } from './visualSections'

import type { FormContext, VisualPatch } from './definition/visualDefinition'
import type { Visual } from './visual'

type VisualFormatProps = {
  context: FormContext<Visual>
  sectionKey: string | undefined
  onSectionChange: (key: string) => void
  onUpdate: (patch: VisualPatch<Visual>) => void
}

/**
 * Format tab of any visual: a row with the icon of each section, below it
 * the open one. The icon of a hidden section is dimmed.
 * @param props What the forms read, the handlers and the key of the open
 *   section; the first one opens if this visual does not have it.
 */
function VisualFormat({
  context,
  sectionKey,
  onSectionChange,
  onUpdate,
}: VisualFormatProps) {
  const sections = getVisualSections(context, onUpdate)
  const openSection =
    sections.find(({ form }) => form.key === sectionKey) ?? sections[0]
  return (
    <Tabs
      items={sections.map(({ form, part }) => ({
        content: <Section context={context} form={form} part={part} />,
        icon: form.icon,
        isDimmed: form.eye !== undefined && !getBlock(part)[form.eye],
        label: form.title,
        value: form.key,
      }))}
      label="Sections"
      value={openSection.form.key}
      variant="icon"
      onValueChange={onSectionChange}
    />
  )
}

export default VisualFormat
