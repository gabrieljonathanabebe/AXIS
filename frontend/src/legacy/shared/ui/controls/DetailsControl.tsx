import SwatchButton from '@/shared/ui/primitives/SwatchButton'
import Popover from '../primitives/Popover'

import type { ReactNode } from 'react'

// ===== TYPES =================================================================
type DetailsControlProps = {
  children: ReactNode
  fitsContent?: boolean
  icon: ReactNode
  label: string
  text: string
}

// ===== COMPONENT =============================================================
/**
 * Control whose icon opens details, built like the control of a paint: the
 * icon in place of the swatch, a short text next to it, e.g. the kind of
 * an effect or a preview of a number format. The details come as an
 * editor that renders its own `Editor` frame; loose rows are wrapped by
 * their caller. `fitsContent` gives the details the width of their rows.
 * @param props Name for screen readers, icon, text, details and their
 *   width.
 */
function DetailsControl({
  children,
  fitsContent = false,
  icon,
  label,
  text,
}: DetailsControlProps) {
  return (
    <div className="control-frame swatch-control">
      <Popover
        className={fitsContent ? 'is-fit-content' : ''}
        label={label}
        variant="editor"
        renderTrigger={(triggerProps) => (
          <SwatchButton
            {...triggerProps}
            icon={icon}
            label={`Edit ${label.toLowerCase()}`}
            title={label}
          />
        )}
      >
        {children}
      </Popover>
      <span className="swatch-control-name">{text}</span>
    </div>
  )
}

export default DetailsControl
