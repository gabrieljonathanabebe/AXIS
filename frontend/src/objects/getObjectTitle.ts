import { getObjectDefinition } from './objectDefinitions'

import type { DataField } from '@/datasets/types'
import type { ObjectInstance } from './types'

/**
 * Returns the title an object shows, e.g. as its name for screen readers.
 * @param object Object whose title is shown.
 * @param fields Dataset fields, which default titles are built from.
 * @returns The own title, or the default title of its kind without one.
 */
export function getObjectTitle(
  object: ObjectInstance,
  fields: DataField[],
): string {
  const { getDefaultTitle } = getObjectDefinition(object.kind)
  return object.title.text ?? getDefaultTitle(object, fields)
}
