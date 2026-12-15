import { capitalize } from '@/legacy/shared/format/capitalize'
import { getObjectDefinition } from './objectRegistry'

import type { DataField } from '@/legacy/datasets/types'
import type { FormatElementOption } from '@/legacy/shared/ui/containers/FormatPanel'
import type { ObjectFormatElement, ObjectInstance } from './objectRegistry'

// ===== HELPERS ===============================================================
/**
 * Lists the elements of an object's kind with their entries, in the order
 * of the blueprint, e.g. marks, axes, legend and color scale of a chart.
 * @param object Object whose kind is asked.
 * @returns Each element with its entry.
 */
function getObjectFormatElementEntries(object: ObjectInstance) {
  const { formatElements } = getObjectDefinition(object.kind)
  const elements = Object.keys(formatElements) as ObjectFormatElement[]
  return elements.flatMap((element) => {
    const entry = formatElements[element]
    return entry ? [{ element, entry }] : []
  })
}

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
  const { label } = getObjectDefinition(object.kind)
  const contentOptions = getObjectFormatElementEntries(object).flatMap(
    ({ element, entry }) => {
      return (entry.isShown?.(object, fields) ?? true)
        ? [{ label: entry.label, value: element }]
        : []
    },
  )
  return [{ label: capitalize(label), value: 'container' }, ...contentOptions]
}

/**
 * Finds the element the format panel opens for an element of an object:
 * a small element opens the element it is a group of, e.g. a data label
 * the marks; the title opens the container for every kind.
 * @param object Object the element belongs to.
 * @param element Element that was clicked or chosen.
 * @returns The element of the panel, or the element itself.
 */
export function getObjectParentFormatElement(
  object: ObjectInstance,
  element: ObjectFormatElement,
): ObjectFormatElement {
  if (element === 'title') {
    return 'container'
  }
  const parent = getObjectFormatElementEntries(object).find(({ entry }) => {
    return entry.groups?.includes(element)
  })
  return parent?.element ?? element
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
export function resolveObjectFormatElement(
  object: ObjectInstance,
  element: ObjectFormatElement,
  fields: DataField[],
): ObjectFormatElement {
  const parentElement = getObjectParentFormatElement(object, element)
  const hasElement = getObjectFormatElementOptions(object, fields).some(
    ({ value }) => value === parentElement,
  )
  return hasElement ? element : 'container'
}
