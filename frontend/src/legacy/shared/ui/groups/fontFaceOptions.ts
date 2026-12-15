import type { FontStyle, FontWeight, TextFace } from '@/legacy/shared/textStyle'
import type { OptionItem } from '@/shared/ui/primitives/optionItem'

// ===== TYPES =================================================================
/** Weight and slant as one value of a select, e.g. "bold-italic". */
export type FontFaceKey = `${FontWeight}-${FontStyle}`

// ===== CONSTANTS =============================================================
/** Weights from light to bold with their names. */
const FONT_WEIGHTS = [
  { label: 'Light', value: 'light' },
  { label: 'Medium', value: 'medium' },
  { label: 'Bold', value: 'bold' },
] satisfies OptionItem<FontWeight>[]

/** Upright first, then italic. */
const FONT_STYLES: FontStyle[] = ['normal', 'italic']

/**
 * The six faces of Inter: each weight upright and italic, e.g. "Medium",
 * "Medium Italic".
 */
export const FONT_FACE_OPTIONS: OptionItem<FontFaceKey>[] =
  FONT_WEIGHTS.flatMap((weight) => {
    return FONT_STYLES.map((fontStyle) => ({
      label: fontStyle === 'italic' ? `${weight.label} Italic` : weight.label,
      value: `${weight.value}-${fontStyle}` as const,
    }))
  })

// ===== FUNCTIONS =============================================================
/**
 * Key of the face of a text, e.g. bold and italic → "bold-italic".
 * @param face Weight and slant, e.g. of a whole text style.
 * @returns Key of the option that shows the face.
 */
export function toFontFaceKey({
  fontStyle,
  fontWeight,
}: TextFace): FontFaceKey {
  return `${fontWeight}-${fontStyle}`
}

/**
 * Face of a key, the reverse of `toFontFaceKey`, e.g. "light-normal" →
 * light and upright.
 * @param key Key of an option.
 * @returns Weight and slant.
 */
export function fromFontFaceKey(key: FontFaceKey): TextFace {
  const [fontWeight, fontStyle] = key.split('-') as [FontWeight, FontStyle]
  return { fontStyle, fontWeight }
}
