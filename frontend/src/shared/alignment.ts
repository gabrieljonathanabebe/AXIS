// ===== TYPES =================================================================
/**
 * Where something stands along a line: at the start, in the middle or at
 * the end. Two blocks share it, each with its own meaning: a position
 * places the box of an element along a side, a text style the lines
 * inside their box.
 */
export type Alignment = 'start' | 'center' | 'end'
