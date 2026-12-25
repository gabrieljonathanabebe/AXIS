import { createColor } from './createColor'

import type { MarkEffect } from '@/shared/blocks/markEffect'

// ===== TYPES =================================================================
/** Shadow fields of ECharts, e.g. in a line style or the item style of bars. */
type EffectOption = {
  shadowBlur?: number
  shadowColor?: string
  shadowOffsetX?: number
  shadowOffsetY?: number
}

// ===== FUNCTION ==============================================================
/**
 * Translates the effect of a mark into ECharts shadow fields. A glow takes
 * the color of its mark, a shadow its own color; a shadow without a hex
 * value takes the mark color too. Without a mark color, e.g. for dimmed
 * marks or under a continuous color scale, both stay off, since ECharts
 * would draw a black glow there.
 * @param effect Effect of one mark, e.g. a line.
 * @param markColor Resolved series color, or undefined without effects.
 * @returns Shadow fields, or no fields without an effect.
 */
export function createEffectOption(
  effect: MarkEffect,
  markColor: string | undefined,
): EffectOption {
  if (!effect.visible || !markColor) {
    return {}
  }
  if (effect.kind === 'glow') {
    return { shadowBlur: effect.blur, shadowColor: markColor }
  }
  return {
    shadowBlur: effect.blur,
    shadowColor: createColor(effect.color, markColor),
    shadowOffsetX: effect.offsetX,
    shadowOffsetY: effect.offsetY,
  }
}
