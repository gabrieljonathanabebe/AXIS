import { Radius } from 'lucide-react'

import {
  changePaintType,
  getPaintType,
  hasPaintChoice,
  PAINT_TYPE_LABELS,
} from '@/shared/paint'
import { DATA_COLOR_PRESET } from '../controls/colorPresets'
import NumberControl from '../controls/NumberControl'
import SelectControl from '../controls/SelectControl'
import EmptyState from '../display/EmptyState'
import OptionLabel from '../display/OptionLabel'
import ColorGroup from '../groups/ColorGroup'
import GradientStopsGroup from '../groups/GradientStopsGroup'
import Group from '../groups/Group'
import Row from '../rows/Row'
import Editor from './Editor'

import type { ReactNode } from 'react'
import type { Paint, PaintOptions } from '@/shared/paint'
import type { ColorPreset } from '../controls/colorPresets'

// ===== TYPES =================================================================
type PaintEditorProps = {
  label: string
  options: PaintOptions
  value: Paint
  onChange: (value: Paint) => void
}

// ===== CONSTANTS =============================================================
/** Widest turn of a gradient in either direction, a half turn. */
const MAX_GRADIENT_ANGLE = 180

/** Reach of a radial center as a share of its area; it may lie outside. */
const RADIAL_CENTER_RANGE = { max: 1.5, min: -0.5 }

/** Largest radius of a radial gradient as a share of its area. */
const MAX_RADIAL_RADIUS = 2

// ===== COMPONENT =============================================================
/**
 * Editor of a paint behind its swatch, like the format panel with its
 * elements: the type menu on top when the place offers more than one
 * type, then the groups of the type, the color for solid, the angle of a
 * linear or the shape of a radial gradient, each gradient with its stops.
 * `options` say which colors and types the place allows, e.g. the data
 * color only where there is data; a stop color opens this editor again
 * with solid only.
 * @param props Name, allowed types and colors, paint and handler.
 */
function PaintEditor({
  label,
  options,
  value: paint,
  onChange: setPaint,
}: PaintEditorProps) {
  // ===== LOCAL CONSTANTS =====================================================
  const typeOptions = options.types.map((type) => {
    return { label: PAINT_TYPE_LABELS[type], value: type }
  })

  // ===== FUNCTIONS ===========================================================
  /**
   * Type menu with a preview of each type as the heading of the editor,
   * like the element select of the format panel; nothing when the place
   * offers a single type.
   */
  function getTypeRow(): ReactNode {
    if (typeOptions.length < 2) {
      return null
    }
    return (
      <SelectControl
        label={`${label} paint type`}
        options={typeOptions}
        renderOption={(option) => (
          <OptionLabel
            icon={
              <span
                aria-hidden="true"
                className={`paint-type-preview is-${option.value}`}
              />
            }
            option={option}
          />
        )}
        value={getPaintType(paint)}
        variant="title"
        onChange={(type) => setPaint(changePaintType(paint, type))}
      />
    )
  }

  /**
   * Groups of the paint type: the color of a solid paint, or a hint where
   * the data color is the only color, else angle or shape and the stops
   * of the gradient.
   * @returns The groups of the type.
   */
  function getTypeGroups(): ReactNode {
    if (paint.kind === 'solid') {
      if (options.colors === 'data') {
        return (
          <EmptyState
            description="The color comes from the group Data color."
            icon={<DATA_COLOR_PRESET.icon />}
            size="sm"
            title="Data color"
          />
        )
      }
      const presets: ColorPreset[] =
        options.colors === 'both' ? [DATA_COLOR_PRESET] : []
      return (
        <ColorGroup
          label={label}
          presets={presets}
          value={paint.color}
          onChange={(color) => setPaint({ ...paint, color })}
        />
      )
    }
    const stopOptions: PaintOptions = { ...options, types: ['solid'] }
    const stopsGroup = (
      <GradientStopsGroup
        label={label}
        renderColorEditor={(value, onChange) =>
          hasPaintChoice(value, stopOptions) ? (
            <PaintEditor
              label={`${label} stop`}
              options={stopOptions}
              value={value}
              onChange={onChange}
            />
          ) : null
        }
        value={paint.stops}
        onChange={(stops) => setPaint({ ...paint, stops })}
      />
    )
    if (paint.type === 'linear') {
      return (
        <>
          <Group title="Angle">
            <Row>
              <NumberControl
                label={`${label} angle`}
                max={MAX_GRADIENT_ANGLE}
                min={-MAX_GRADIENT_ANGLE}
                unit="degree"
                value={paint.angle}
                onValueChange={(angle) => setPaint({ ...paint, angle })}
              />
            </Row>
          </Group>
          {stopsGroup}
        </>
      )
    }
    return (
      <>
        <Group title="Shape">
          <Row>
            <NumberControl
              icon="X"
              label={`${label} center x`}
              max={RADIAL_CENTER_RANGE.max}
              min={RADIAL_CENTER_RANGE.min}
              unit="fraction"
              value={paint.centerX}
              onValueChange={(centerX) => setPaint({ ...paint, centerX })}
            />
            <NumberControl
              icon="Y"
              label={`${label} center y`}
              max={RADIAL_CENTER_RANGE.max}
              min={RADIAL_CENTER_RANGE.min}
              unit="fraction"
              value={paint.centerY}
              onValueChange={(centerY) => setPaint({ ...paint, centerY })}
            />
          </Row>
          <Row>
            <NumberControl
              icon={<Radius size={14} />}
              label={`${label} radius`}
              max={MAX_RADIAL_RADIUS}
              min={0.01}
              unit="fraction"
              value={paint.radius}
              onValueChange={(radius) => setPaint({ ...paint, radius })}
            />
          </Row>
        </Group>
        {stopsGroup}
      </>
    )
  }

  // ===== JSX RETURN ==========================================================
  return (
    <Editor>
      {getTypeRow()}
      {getTypeGroups()}
    </Editor>
  )
}

export default PaintEditor
