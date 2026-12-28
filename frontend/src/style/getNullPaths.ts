/**
 * Lists where a value holds null, e.g. "xAxis.range.max"; the tests of
 * the resolvers check with it that no null of the style is left.
 * @param value Value to search, a block or a list.
 * @param path Path of the value itself.
 * @returns The paths of all null inside.
 */
export function getNullPaths(value: unknown, path = ''): string[] {
  if (value === null) {
    return [path]
  }
  if (typeof value !== 'object') {
    return []
  }
  return Object.entries(value).flatMap(([key, item]) => {
    return getNullPaths(item, path === '' ? key : `${path}.${key}`)
  })
}
