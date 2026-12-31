import { CONTAINER_SECTION_FORM, resolveContainer } from './container'
import { getVisualDefinition } from './registry'
import { resolveTitle, TITLE_SECTION_FORM } from './titleSection'

import type { DataField } from '@/datasets/types'
import type { Part } from '@/shared/ui/form/createParts'
import type { AnySectionForm } from '@/shared/ui/form/Section'
import type { ResolvedStyle } from '@/style/resolveStyle'
import type { FormContext, VisualPatch } from './definition/visualDefinition'
import type { Visual } from './visual'

/** A section with what it edits. */
export type VisualSection = { form: AnySectionForm; part: Part }

/**
 * Gathers what the forms of a visual read: its blueprint, its resolved
 * data and type, and the style.
 * @param visual Visual the forms edit.
 * @param fields Fields of its dataset, empty without one.
 * @param style Resolved style of the dashboard.
 * @returns The context of its sections.
 */
export function createFormContext(
  visual: Visual,
  fields: DataField[],
  style: ResolvedStyle,
): FormContext<Visual> {
  const definition = getVisualDefinition(visual.kind)
  const setup = {
    data: definition.resolveData(visual, fields),
    type: definition.types[visual.type],
  }
  return { definition, setup, style, visual }
}

/**
 * Lists the sections of a visual from the outside in: container and title,
 * the same for every kind, then those of its blueprint. What the setup
 * does not read is left out, e.g. the legend without a color field.
 * @param context What the forms of the visual read.
 * @param onUpdate Takes a change as a patch of the visual.
 * @returns The sections to show, each with its value.
 */
export function getVisualSections(
  { definition, setup, style, visual }: FormContext<Visual>,
  onUpdate: (patch: VisualPatch<Visual>) => void,
): VisualSection[] {
  const { appearance, container, title } = visual
  const values: Record<string, unknown> = { ...appearance, container, title }
  const resolvedValues: Record<string, unknown> = {
    ...definition.resolveAppearance(visual, setup.data, style),
    container: resolveContainer(container, style),
    title: resolveTitle(title, definition.getDefaultTitle(setup.data), style),
  }
  const forms: AnySectionForm[] = [
    CONTAINER_SECTION_FORM,
    TITLE_SECTION_FORM,
    ...definition.sections,
  ]

  return forms
    .filter(({ when }) => when?.(setup) ?? true)
    .map((form) => {
      const { key } = form
      const part: Part = {
        resolved: resolvedValues[key],
        value: values[key],
        onChange: (value) => {
          const patch = { [key]: value }
          onUpdate(key in appearance ? { appearance: patch } : patch)
        },
      }
      return { form, part }
    })
}
