/** Keys that go back and forth, by the direction a list runs in. */
const STEP_KEYS = {
  horizontal: { next: 'ArrowRight', previous: 'ArrowLeft' },
  vertical: { next: 'ArrowDown', previous: 'ArrowUp' },
}

/**
 * Finds where a key leads in a list, e.g. in tabs or a menu. The arrow keys
 * go around at both ends, Home and End lead there at once.
 * @param key Pressed key.
 * @param index Item with the focus, or -1 while none has it.
 * @param count Number of items.
 * @param direction Direction the list runs in.
 * @returns Index of the item, or null for any other key.
 */
export function getFocusIndex(
  key: string,
  index: number,
  count: number,
  direction: keyof typeof STEP_KEYS,
): number | null {
  const { next, previous } = STEP_KEYS[direction]
  const indexes: Partial<Record<string, number>> = {
    [next]: index === count - 1 ? 0 : index + 1,
    [previous]: index <= 0 ? count - 1 : index - 1,
    End: count - 1,
    Home: 0,
  }
  return indexes[key] ?? null
}
