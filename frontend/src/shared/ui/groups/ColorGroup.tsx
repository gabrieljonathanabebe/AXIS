import { use } from 'react'
import { HexColorInput, HexColorPicker } from 'react-colorful'

import { normalizeHex } from '@/shared/colorValue'
import {
  getChoiceKey,
  getSwatchColor,
  joinColorPresets,
  SharedColorPresets,
} from '../controls/colorPresets'
import SwatchButton from '../primitives/SwatchButton'
import Group from './Group'

import type { ColorValue } from '@/shared/colorValue'
import type { ColorPreset } from '../controls/colorPresets'

// ===== TYPES =================================================================
type ColorGroupProps<TPreset extends string = never> = {
  label: string
  presets: ColorPreset<TPreset>[]
  value: ColorValue | NoInfer<TPreset>
  onChange: (value: ColorValue | NoInfer<TPreset>) => void
}

// ===== CONSTANTS =============================================================
/** Color the area starts from while the value is a theme color or preset. */
const DEFAULT_PICKER_COLOR = '#8B5CF6'

// ===== COMPONENT =============================================================
/**
 * Group "Color" with the picker of one color: the shared swatches in
 * front, e.g. the colors of the dashboard style, and those of its place,
 * then the color area with the hue slider and the hex value. The content
 * of a solid paint in its editor.
 * @param props Name, swatches, color and its handler.
 */
function ColorGroup<TPreset extends string = never>({
  label,
  presets,
  value,
  onChange,
}: ColorGroupProps<TPreset>) {
  const allPresets = joinColorPresets(use(SharedColorPresets), presets)
  const valueKey = getChoiceKey(value)
  const pickerColor =
    typeof value !== 'string' && value.kind === 'custom'
      ? normalizeHex(value.color)
      : DEFAULT_PICKER_COLOR

  /**
   * Selects a color from the area or the hex field.
   * @param hex Hex color, with or without `#`.
   */
  function selectCustomColor(hex: string): void {
    onChange({ kind: 'custom', color: normalizeHex(hex) })
  }

  return (
    <Group title="Color">
      <div className="color-group stack">
        {allPresets.length > 0 ? (
          <div
            className="color-group-presets"
            role="radiogroup"
            aria-label={`${label} presets`}
          >
            {allPresets.map((preset) => {
              const presetKey = getChoiceKey(preset.value)
              return (
                <SwatchButton
                  key={presetKey}
                  role="radio"
                  aria-checked={presetKey === valueKey}
                  color={getSwatchColor(preset.value)}
                  fill={preset.fill}
                  icon={preset.icon ? <preset.icon size={14} /> : undefined}
                  label={preset.label}
                  onClick={() => onChange(preset.value)}
                />
              )
            })}
          </div>
        ) : null}
        <HexColorPicker color={pickerColor} onChange={selectCustomColor} />
        <label className="color-group-hex-field">
          <span>HEX</span>
          <HexColorInput
            className="color-group-hex-input"
            color={pickerColor}
            prefixed
            aria-label={`${label} hex value`}
            onChange={selectCustomColor}
          />
        </label>
      </div>
    </Group>
  )
}

export default ColorGroup
