import { capitalize } from '@/shared/format/capitalize'
import { getPanelElement } from './formatPanelElement'
import { getObjectDefinition } from './objectRegistry'

import type { DataField } from '@/datasets/types'
import type { FormatElementOption } from '@/shared/ui/containers/FormatPanel'
import type { ObjectFormatElement, ObjectInstance } from './objectRegistry'

// ===== FUNCTIONS =============================================================
/**
 * Lists the elements the format panel offers for an object in reading
 * order: its container, e.g. "Chart", then the elements of its kind that
 * it has now, e.g. a legend only while the colors name categories.
 * @param object Selected object.
 * @param fields Dataset fields, which decide e.g. whether a chart has a
 *   legend or a color scale.
 * @returns Options for the element select of the format panel.
 */
export function getObjectFormatElementOptions(
  object: ObjectInstance,
  fields: DataField[],
): FormatElementOption<ObjectFormatElement>[] {
  const { formatElements, label } = getObjectDefinition(object.kind)
  const elements = Object.keys(formatElements) as ObjectFormatElement[]
  const contentOptions = elements.flatMap((element) => {
    const entry = formatElements[element]
    return entry && (entry.isShown?.(object, fields) ?? true)
      ? [{ label: entry.label, value: element }]
      : []
  })
  return [{ label: capitalize(label), value: 'container' }, ...contentOptions]
}

/**
 * Picks the element the format panel shows for an object: the element
 * chosen last when the object has it or its parent, e.g. the legend or the
 * data labels from chart to chart, else its container, "Chart" or "Card".
 * @param object Selected object.
 * @param element Element chosen last in the format panel.
 * @param fields Dataset fields, which decide whether a chart has a legend
 *   or a color scale.
 * @returns The element to show.
 */
export function resolveFormatElement(
  object: ObjectInstance,
  element: ObjectFormatElement,
  fields: DataField[],
): ObjectFormatElement {
  const panelElement = getPanelElement(element)
  const hasElement = getObjectFormatElementOptions(object, fields).some(
    ({ value }) => value === panelElement,
  )
  return hasElement ? element : 'container'
}
