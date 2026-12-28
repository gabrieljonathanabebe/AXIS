// ===== HELPERS ===============================================================
/** Whether a value is an object or a list, so it has content to compare. */
function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

/**
 * Whether two values of the model have the same content, whatever the
 * order of their keys. A key set to undefined is not a missing key.
 * @param first Value to compare, e.g. the marks of a chart.
 * @param second Value to compare it with.
 * @returns True if everything inside is the same.
 */
function hasSameContent(first: unknown, second: unknown): boolean {
  if (Object.is(first, second)) {
    return true
  }
  if (!isObject(first) || !isObject(second)) {
    return false
  }
  const keys = Object.keys(first)
  return (
    Array.isArray(first) === Array.isArray(second) &&
    keys.length === Object.keys(second).length &&
    keys.every((key) => {
      return (
        Object.hasOwn(second, key) && hasSameContent(first[key], second[key])
      )
    })
  )
}

// ===== FUNCTION ==============================================================
/**
 * Merges a patch into a value. A key with the same content keeps its old
 * object; without any change the value itself comes back. So nothing is
 * drawn or queried again, and no empty undo step is made (3.3).
 * @param value Value to change, e.g. the container of a visual.
 * @param patch Keys that change; each replaces its value as a whole.
 * @returns The changed value, or the value itself.
 */
export function mergePatch<T extends object>(value: T, patch: object = {}): T {
  const changes = Object.entries(patch).filter(([key, next]) => {
    const isKnown = Object.hasOwn(value, key)
    return !isKnown || !hasSameContent(value[key as keyof T], next)
  })
  return changes.length === 0
    ? value
    : { ...value, ...Object.fromEntries(changes) }
}
