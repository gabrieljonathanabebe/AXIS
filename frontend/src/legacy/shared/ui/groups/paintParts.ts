import { createSolidPaint, getPaintColor } from '@/legacy/shared/paint'

import type { ColorValue } from '@/legacy/shared/colorValue'
import type { Fill } from '@/legacy/shared/fill'
import type { Paint } from '@/legacy/shared/paint'
import type { Part } from './createParts'

// ===== FUNCTIONS =============================================================
/**
 * Hands out a stored color as a solid paint, e.g. the color of a text in
 * a paint control; a changed paint is saved back as its color.
 * @param part Label, color and handler, e.g. `part('color')`.
 * @returns The same part as a paint.
 */
export function toSolidPaintPart({
  label,
  value,
  onChange,
}: Part<ColorValue>): Part<Paint> {
  return {
    label,
    value: createSolidPaint(value),
    onChange: (paint) => onChange(getPaintColor(paint)),
  }
}

/**
 * Hands out a color with its opacity as a fill, e.g. of a shadow in a
 * paint row; a changed fill is saved back as color and opacity.
 * @param part Label, value with color and opacity, and handler.
 * @returns The same part as a fill.
 */
export function toFillPart<
  TValue extends { color: ColorValue; opacity: number },
>({ label, value, onChange }: Part<TValue>): Part<Fill> {
  return {
    label,
    value: { opacity: value.opacity, paint: createSolidPaint(value.color) },
    onChange: (fill) => {
      onChange({
        ...value,
        color: getPaintColor(fill.paint),
        opacity: fill.opacity,
      })
    },
  }
}
