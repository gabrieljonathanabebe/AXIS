import { ChartColumn } from 'lucide-react'
import { createContext } from 'react'

import { getColorValueKey, SERIES_COLOR } from '@/legacy/shared/colorValue'

import type { LucideIcon } from 'lucide-react'
import type { ColorValue } from '@/legacy/shared/colorValue'

// ===== TYPES =================================================================
/**
 * Swatch of a color picker, e.g. a color of the dashboard style; `icon`
 * stands in for a color that depends on the data.
 */
export type ColorPreset = {
  icon?: LucideIcon
  label: string
  value: ColorValue
}

// ===== CONSTANTS =============================================================
/**
 * Swatches every color picker shows in front of its own, e.g. the colors
 * of the dashboard style; empty outside a provider.
 */
export const SharedColorPresets = createContext<ColorPreset[]>([])

/** Swatch of the data color, e.g. of a bar fill that follows its series. */
export const DATA_COLOR_PRESET = {
  icon: ChartColumn,
  label: 'Data',
  value: SERIES_COLOR,
} satisfies ColorPreset

// ===== FUNCTIONS =============================================================
/**
 * Joins the shared swatches and those of a place, the shared ones first;
 * a color that is already there drops out, so no swatch shows twice.
 * @param shared Swatches of every picker, e.g. the style colors.
 * @param local Swatches of the place, e.g. the data color.
 * @returns One list without repeated colors.
 */
export function joinColorPresets(
  shared: ColorPreset[],
  local: ColorPreset[],
): ColorPreset[] {
  const seenKeys = new Set<string>()
  return [...shared, ...local].filter((preset) => {
    const key = getColorValueKey(preset.value)
    if (seenKeys.has(key)) {
      return false
    }
    seenKeys.add(key)
    return true
  })
}
