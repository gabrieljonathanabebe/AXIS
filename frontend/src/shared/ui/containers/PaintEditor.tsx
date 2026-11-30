import { Radius } from 'lucide-react'

import {
  addGradientStop,
  changePaintType,
  getPaintType,
  PAINT_TYPE_LABELS,
} from '@/shared/paint'
import NumberControl from '../controls/NumberControl'
import SegmentedControl from '../controls/SegmentedControl'
import OptionLabel from '../display/OptionLabel'
import Group from '../groups/Group'
import GradientStopRow from '../rows/GradientStopRow'
import Row from '../rows/Row'
import SolidEditor from './SolidEditor'

import type { ReactNode } from 'react'
import type { Paint, PaintType } from '@/shared/paint'
import type { ColorPreset } from '../controls/colorPresets'

// ===== TYPES =================================================================
type PaintEditorProps = {
  label: string
  paintTypes: PaintType[]
  presets: ColorPreset[]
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

/** Fewest stops a gradient keeps: its start and its end. */
const MIN_GRADIENT_STOPS = 2

// ===== COMPONENT =============================================================
/**
 * Editor of a paint behind its swatch or gear: the type buttons, then the
 * color of a solid paint (none for the data color), the angle of a linear
 * or center and radius of a radial gradient and its stops with a plus
 * that adds one, e.g. a fade in the data color. Renders nothing when
 * there is nothing to pick, e.g. a solid paint with a single type
 * (`hasPaintEditor`).
 * @param props Name, offered types, swatches, paint and handler.
 */
function PaintEditor({
  label,
  paintTypes,
  presets,
  value: paint,
  onChange: setPaint,
}: PaintEditorProps) {
  // ===== LOCAL CONSTANTS =====================================================
  const typeOptions = paintTypes.map((type) => {
    return { label: PAINT_TYPE_LABELS[type], value: type }
  })
  const typeRow = getTypeRow()

  // ===== FUNCTIONS ===========================================================
  /**
   * Type buttons with icon and label, the first row of the editor across
   * its whole width; nothing when the place offers a single type.
   * @returns The type row or nothing.
   */
  function getTypeRow(): ReactNode {
    if (typeOptions.length < 2) {
      return null
    }
    return (
      <Row>
        <SegmentedControl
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
          onValueChange={(type) => setPaint(changePaintType(paint, type))}
        />
      </Row>
    )
  }

  // ===== JSX RETURN ==========================================================
  if (paint.kind === 'solid') {
    if (!typeRow || paint.color.kind === 'series') {
      return typeRow
    }
    return (
      <>
        {typeRow}
        <Group title="Color">
          <SolidEditor
            label={label}
            presets={presets}
            value={paint.color}
            onChange={(color) => setPaint({ ...paint, color })}
          />
        </Group>
      </>
    )
  }
  return (
    <>
      {typeRow}
      {paint.type === 'linear' ? (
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
      ) : (
        <Group title="Shape">
          <Row>
            <NumberControl
              icon="X"
              label={`${label} center x`}
              max={RADIAL_CENTER_RANGE.max}
              min={RADIAL_CENTER_RANGE.min}
              unit="fraction"
              value={paint.centerX}
              onValueChange={(centerX) => {
                setPaint({ ...paint, centerX })
              }}
            />
            <NumberControl
              icon="Y"
              label={`${label} center y`}
              max={RADIAL_CENTER_RANGE.max}
              min={RADIAL_CENTER_RANGE.min}
              unit="fraction"
              value={paint.centerY}
              onValueChange={(centerY) => {
                setPaint({ ...paint, centerY })
              }}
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
              onValueChange={(radius) => {
                setPaint({ ...paint, radius })
              }}
            />
          </Row>
        </Group>
      )}
      <Group
        title="Stops"
        onAdd={() => {
          setPaint({ ...paint, stops: addGradientStop(paint.stops) })
        }}
      >
        {paint.stops.map((stop, index) => (
          <GradientStopRow
            // Stops carry no id; rows keep the order the stops were added
            // in, so a row does not jump while its position is scrubbed.
            key={index}
            isRemovable={paint.stops.length > MIN_GRADIENT_STOPS}
            label={`${label} stop ${index + 1}`}
            presets={presets}
            value={stop}
            onChange={(nextStop) => {
              setPaint({ ...paint, stops: paint.stops.with(index, nextStop) })
            }}
            onRemove={() => {
              setPaint({ ...paint, stops: paint.stops.toSpliced(index, 1) })
            }}
          />
        ))}
      </Group>
    </>
  )
}

export default PaintEditor
