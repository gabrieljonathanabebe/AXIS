// ===== TYPES =================================================================
/**
 * One value a form edits: as stored, as it applies now with type and style
 * filled in, and how to change it.
 */
export type Part = {
  resolved: unknown
  value: unknown
  onChange: (value: unknown) => void
}

/** A block of the model, read by the keys its form names. */
type Block = Record<string, unknown>

// ===== FUNCTIONS =============================================================
/**
 * Reads the block of a part. On Auto it is the one of the style, so the
 * first change stores that block as a whole, with the change in it (11.7).
 * @param part Part whose value is a block, e.g. a border.
 * @returns The stored block, or on Auto the one that applies.
 */
export function getBlock({ resolved, value }: Part): Block {
  return (value ?? resolved) as Block
}

/**
 * Hands out the parts of a block: `part('width')` is the width of a
 * border, and its handler hands on the whole border with the new width.
 * A part that is a block can be split again.
 * @param whole Part to split, e.g. the border of a container.
 * @returns Function that returns the part under a key.
 */
export function createParts(whole: Part) {
  const block = getBlock(whole)
  const resolvedBlock = whole.resolved as Block

  /**
   * Part of the block under one key.
   * @param key Key the form names, e.g. `width`.
   */
  function part(key: string): Part {
    return {
      resolved: resolvedBlock[key],
      value: block[key],
      onChange: (value) => whole.onChange({ ...block, [key]: value }),
    }
  }

  return part
}
