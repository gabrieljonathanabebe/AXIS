import { useState } from 'react'
import { HexColorInput } from 'react-colorful'

import { createColorValue, normalizeHex } from '@/legacy/shared/colorValue'
import {
  createSolidPaint,
  getPaintCss,
  PAINT_TYPE_LABELS,
} from '@/legacy/shared/paint'
import SwatchButton from '@/shared/ui/primitives/SwatchButton'
import Popover from '../primitives/Popover'
import { DATA_COLOR_PRESET } from './colorPresets'

import type { ReactNode } from 'react'
import type { Paint } from '@/legacy/shared/paint'
import type { PopoverTriggerProps } from '../primitives/Popover'

// ===== TYPES =================================================================
type PaintControlProps = {
  children?: ReactNode
  label: string
  name?: string
  open?: boolean
  value: Paint
  onChange?: (value: Paint) => void
  onOpenChange?: (open: boolean) => void
}

// ===== COMPONENT =============================================================
/**
 * Control of a paint: its swatch shows the paint itself, a gradient
 * included, and opens `children`, the editor of the paint. Next to it
 * stands the hex value of an own color, which can be typed, "Data" for
 * the data color or the type of a gradient; `name` replaces that text,
 * e.g. "Scale". Without `children` there is nothing to pick and the
 * swatch only shows the paint, e.g. the data color under a color scale.
 * `open` and `onOpenChange` let a list open the editor itself, e.g.
 * after adding.
 * @param props Editor, name, paint, open state and handlers.
 */
function PaintControl({
  children,
  label,
  name,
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
    if (name) {
      return name
    }
    return value.kind === 'gradient'
      ? PAINT_TYPE_LABELS[value.type]
      : DATA_COLOR_PRESET.label
  }

  /**
   * Swatch of the paint, or the icon of the data color; it opens the
   * editor, or only shows the paint when there is nothing to pick.
   * @param buttonProps Props of the popover trigger, or `disabled`.
   * @returns The swatch.
   */
  function renderSwatch(
    buttonProps: PopoverTriggerProps | { disabled: true },
  ): ReactNode {
    return (
      <SwatchButton
        {...buttonProps}
        fill={color?.kind === 'series' ? undefined : getPaintCss(value)}
        icon={color?.kind === 'series' ? <DataIcon size={14} /> : undefined}
        label={`Edit ${label.toLowerCase()}`}
        title={label}
      />
    )
  }

  return (
    <div className="control-frame swatch-control">
      {children ? (
        <Popover
          label={label}
          open={isOpen}
          variant="editor"
          onOpenChange={setIsOpen}
          renderTrigger={renderSwatch}
        >
          {children}
        </Popover>
      ) : (
        renderSwatch({ disabled: true })
      )}
      {color?.kind === 'custom' ? (
        <HexColorInput
          className="swatch-control-hex"
          color={color.color}
          aria-label={`${label} hex value`}
          onChange={(hex) => {
            onChange?.(createSolidPaint(createColorValue(normalizeHex(hex))))
          }}
        />
      ) : (
        <span className="swatch-control-name">{getName()}</span>
      )}
    </div>
  )
}

export default PaintControl
