import type { ObjectInstance } from './objectRegistry'

// ===== FUNCTIONS =============================================================
/**
 * Finds an object on the canvas by its ID, e.g. the selected one.
 * @param objects Objects on the canvas.
 * @param objectId ID to look for, or null when nothing is selected.
 * @returns The object, or null when the ID is unknown.
 */
export function findObject(
  objects: ObjectInstance[],
  objectId: string | null,
): ObjectInstance | null {
  return objects.find(({ id }) => id === objectId) ?? null
}

/**
 * Tells whether an object is on the canvas, e.g. before it is selected.
 * @param objects Objects on the canvas.
 * @param objectId ID to look for, or null when nothing is selected.
 * @returns True if an object has the ID.
 */
export function hasObject(
  objects: ObjectInstance[],
  objectId: string | null,
): boolean {
  return findObject(objects, objectId) !== null
}
