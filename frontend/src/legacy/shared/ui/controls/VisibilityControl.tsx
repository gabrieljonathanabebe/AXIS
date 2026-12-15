import { Eye, EyeOff } from 'lucide-react'

import IconButton from '@/shared/ui/primitives/IconButton'

type VisibilityControlProps = {
  /** Name of what the eye shows or hides, e.g. "Border". */
  label: string
  visible: boolean
  onChange: (visible: boolean) => void
}

/**
 * Eye that shows or hides a group or a whole element, e.g. a border or
 * the legend; its name says what a click does, e.g. "Hide border".
 * @param props Name, visibility and handler.
 */
function VisibilityControl({
  label,
  visible,
  onChange,
}: VisibilityControlProps) {
  return (
    <IconButton
      label={`${visible ? 'Hide' : 'Show'} ${label.toLowerCase()}`}
      size="xs"
      variant="ghost"
      onClick={() => onChange(!visible)}
    >
      {visible ? <Eye size={14} /> : <EyeOff size={14} />}
    </IconButton>
  )
}

export default VisibilityControl
