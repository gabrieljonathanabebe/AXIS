/**
 * Finds the canvas around a part of it, e.g. to keep something inside what
 * it shows of the page.
 * @param target Element, or the target of an event.
 * @returns The canvas, or null outside of it.
 */
export function findCanvas(target: unknown): Element | null {
  return target instanceof Element ? target.closest('.canvas-panel') : null
}
