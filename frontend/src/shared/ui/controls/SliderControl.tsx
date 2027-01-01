import NumberInput from '@/shared/ui/primitives/NumberInput'
import { createShownNumber } from './createShownNumber'

import type { LucideIcon } from 'lucide-react'
import type { CSSProperties } from 'react'
import type { ControlProps } from '@/shared/ui/form/Control'
import type { NumberUnit } from './numberUnits'

// ===== TYPES =================================================================
/**
 * Number on a scale with two ends, e.g. the blur of a material. The icon
 * in front only marks the field; the track is what is dragged.
 */
export type SliderControlForm = {
  icon?: LucideIcon
  kind: 'slider'
  max: number
  min: number
  step?: number
  unit?: NumberUnit
}

type SliderStyle = CSSProperties & { '--slider-share': number }

// ===== COMPONENT =============================================================
/**
 * Slider with its number behind it: dragging the track or its arrow keys
 * step the value, the number can also be typed. The part up to the handle
 * is filled. A click also sets the focus, which Safari leaves out, so the
 * arrow keys go on from there.
 * @param props Form with label, bounds and unit, value and handler.
 */
function SliderControl(props: ControlProps<SliderControlForm, number>) {
  const { icon: Icon, label } = props.form
  const { bounds, suffix, value, onValueChange } = createShownNumber(props)
  const { max = 0, min = 0 } = bounds
  const shownValue = value ?? min
  const style: SliderStyle = {
    '--slider-share': (shownValue - min) / (max - min),
  }
  return (
    <div className="slider-control control-frame pill">
      {Icon ? <Icon className="slider-control-icon" size={14} /> : null}
      <input
        {...bounds}
        aria-label={label}
        className="slider-control-track"
        style={style}
        type="range"
        value={shownValue}
        onChange={(event) => onValueChange(event.target.valueAsNumber)}
        onClick={(event) => event.currentTarget.focus()}
      />
      <NumberInput
        {...bounds}
        label={label}
        value={value}
        onValueChange={onValueChange}
      />
      {suffix ? <span className="number-control-unit">{suffix}</span> : null}
    </div>
  )
}

export default SliderControl
