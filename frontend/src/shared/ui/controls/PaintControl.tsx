import { useState } from 'react'
import { HexColorInput } from 'react-colorful'

import { createColorValue, normalizeHex } from '@/shared/colorValue'
import {
  createSolidPaint,
  getPaintCss,
  PAINT_TYPE_LABELS,
} from '@/shared/paint'
import Popover from '../primitives/Popover'
import SwatchButton from '../primitives/SwatchButton'
import { DATA_COLOR_PRESET } from './colorPresets'

import type { ReactNode } from 'react'
import type { Paint } from '@/shared/paint'

// ===== TYPES =================================================================
type PaintControlProps = {
  children: ReactNode
  label: string
  open?: boolean
  value: Paint
  onChange: (value: Paint) => void
  onOpenChange?: (open: boolean) => void
}

// ===== COMPONENT =============================================================
/**
 * Control of a paint: its swatch shows the paint itself, a gradient
 * included, and opens `children`, the editor of the paint. Next to it
 * stands the hex value of an own color, which can be typed, "Data" for
 * the data color or the type of a gradient. `open` and `onOpenChange`
 * let a list open the editor itself, e.g. after adding.
 * @param props Editor, name, paint, open state and handlers.
 */
function PaintControl({
  children,
  label,
  open,
  value,
  onChange,
  onOpenChange,
}: PaintControlProps) {
  const [ownOpen, setOwnOpen] = useState(false)
  const isOpen = open ?? ownOpen
  const setIsOpen = onOpenChange ?? setOwnOpen
  const color = value.kind === 'solid' ? value.color : null
  const DataIcon = DATA_COLOR_PRESET.icon

  /**
   * Text next to the swatch when the paint has no hex value to type.
   * @returns "Data" or the name of the gradient type.
   */
  function getName(): string {
    return value.kind === 'gradient'
      ? PAINT_TYPE_LABELS[value.type]
      : DATA_COLOR_PRESET.label
  }

  return (
    <div className="control-frame swatch-control">
      <Popover
        label={label}
        open={isOpen}
        variant="editor"
        onOpenChange={setIsOpen}
        renderTrigger={(triggerProps) => (
          <SwatchButton
            {...triggerProps}
            fill={color?.kind === 'series' ? undefined : getPaintCss(value)}
            icon={color?.kind === 'series' ? <DataIcon size={14} /> : undefined}
            label={`Edit ${label.toLowerCase()}`}
            title={label}
          />
        )}
      >
        {children}
      </Popover>
      {color?.kind === 'custom' ? (
        <HexColorInput
          className="swatch-control-hex"
          color={color.color}
          aria-label={`${label} hex value`}
          onChange={(hex) => {
            onChange(createSolidPaint(createColorValue(normalizeHex(hex))))
          }}
        />
      ) : (
        <span className="swatch-control-name">{getName()}</span>
      )}
    </div>
  )
}

export default PaintControl
