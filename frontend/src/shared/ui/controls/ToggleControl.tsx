import type { LucideIcon } from 'lucide-react'
import type { ControlProps } from '@/shared/ui/form/Control'

// ===== TYPES =================================================================
/** Yes or no, e.g. whether a title wraps; `visible` is the eye instead. */
export type ToggleControlForm = { icon?: LucideIcon; kind: 'toggle' }

// ===== COMPONENT =============================================================
/**
 * Field with a switch at its end; a click anywhere in it turns it on or
 * off.
 * @param props Form with label and icon, value and handler.
 */
function ToggleControl({
  form,
  resolved,
  value,
  onChange,
}: ControlProps<ToggleControlForm, boolean>) {
  const { icon: Icon, label } = form
  return (
    <label className="toggle-control control-frame pill">
      {Icon ? <Icon size={14} /> : null}
      <input
        aria-label={label}
        checked={value ?? resolved ?? false}
        className="toggle-control-switch"
        role="switch"
        type="checkbox"
        onChange={(event) => onChange(event.target.checked)}
      />
    </label>
  )
}

export default ToggleControl
