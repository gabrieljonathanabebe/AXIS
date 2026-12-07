/**
 * Writes the first letter of a text large, e.g. "chart" → "Chart".
 * @param text Word or phrase, e.g. the name of a kind of object.
 * @returns The text with a capital first letter.
 */
export function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1)
}
