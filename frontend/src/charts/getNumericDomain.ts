// ===== TYPES =================================================================
/** Smallest and largest number of a list, e.g. of the color values. */
export type NumericDomain = {
  min: number
  max: number
}

// ===== FUNCTION ==============================================================
/**
 * Finds the smallest and largest finite number of a list; other values,
 * e.g. empty cells, do not count.
 * @param values Values of one field, as the query returns them.
 * @returns The bounds, or null without any number.
 */
export function getNumericDomain(
  values: readonly unknown[],
): NumericDomain | null {
  const numericValues = values.filter((value): value is number => {
    return typeof value === 'number' && Number.isFinite(value)
  })

  if (numericValues.length === 0) {
    return null
  }

  return {
    min: Math.min(...numericValues),
    max: Math.max(...numericValues),
  }
}
