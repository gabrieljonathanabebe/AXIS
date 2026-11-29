// ===== TYPES =================================================================
/** One part of a spec as a group takes it: label, value and handler. */
export type Part<TValue> = {
  label: string
  value: TValue
  onChange: (value: TValue) => void
}

// ===== FUNCTIONS =============================================================
/**
 * Hands out the parts of a value to its groups: `part('position')` is the
 * label, the position and a handler that saves the whole value with the
 * changed position. A part can be split again, e.g.
 * `createParts(part('surface'))`; a key the value lacks is a type error.
 * @param whole Label, value and handler of the element.
 * @returns Function that returns the part for a key.
 */
export function createParts<TValue extends object>({
  label,
  value,
  onChange,
}: Part<TValue>) {
  /**
   * Part of the value under one key.
   * @param key Key of the part, e.g. `'position'`.
   * @returns Label, value of the key and a handler that saves the whole value.
   */
  function part<TKey extends keyof TValue>(key: TKey): Part<TValue[TKey]> {
    return {
      label,
      value: value[key],
      onChange: (next) => onChange({ ...value, [key]: next }),
    }
  }

  return part
}
