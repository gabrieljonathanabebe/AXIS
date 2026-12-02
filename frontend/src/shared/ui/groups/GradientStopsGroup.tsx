import { Blend } from 'lucide-react'
import { useState } from 'react'

import {
  createSolidPaint,
  getAddedStopPosition,
  getGradientStopAt,
  getPaintColor,
  getSortedStops,
  placeGradientStop,
} from '@/shared/paint'
import GradientBarControl from '../controls/GradientBarControl'
import NumberControl from '../controls/NumberControl'
import PaintControl from '../controls/PaintControl'
import Row from '../rows/Row'
import Group from './Group'

import type { ReactNode } from 'react'
import type { GradientStop, Paint } from '@/shared/paint'

// ===== TYPES =================================================================
type GradientStopsGroupProps = {
  label: string
  renderColorEditor: (
    value: Paint,
    onChange: (value: Paint) => void,
  ) => ReactNode
  value: GradientStop[]
  onChange: (value: GradientStop[]) => void
}

// ===== CONSTANTS =============================================================
/** Fewest stops a gradient keeps: its start and its end. */
const MIN_GRADIENT_STOPS = 2

// ===== COMPONENT =============================================================
/**
 * Group "Stops" of a gradient, as in Figma: the gradient as a bar with a
 * handle per stop, then one row per stop sorted by position with its
 * position, color and opacity and a minus while more than two are left.
 * One stop is always selected, its handle and row highlighted; the plus
 * adds a stop halfway to the next one, in the color of the gradient
 * there. The editor of a stop color comes from the caller, since it is
 * the editor of a paint, which holds this group; without one, e.g. for
 * stops in the data color, the swatch only shows the color.
 * @param props Name, editor of a stop color, stops and handler.
 */
function GradientStopsGroup({
  label,
  renderColorEditor,
  value,
  onChange,
}: GradientStopsGroupProps) {
  // ===== LOCAL CONSTANTS =====================================================
  const [selectedIndex, setSelectedIndex] = useState(0)
  const stops = getSortedStops(value)
  const selected = Math.min(selectedIndex, stops.length - 1)
  const isRemovable = stops.length > MIN_GRADIENT_STOPS

  // ===== FUNCTIONS ===========================================================
  /**
   * Saves the stops sorted and selects one of them, e.g. a stop just
   * added or dragged past its neighbor.
   * @param nextStops Stops with the placed one among them.
   * @param stop The stop to select.
   */
  function placeStop(nextStops: GradientStop[], stop: GradientStop): void {
    const placed = placeGradientStop(nextStops, stop)
    setSelectedIndex(placed.index)
    onChange(placed.stops)
  }

  /**
   * Changes one stop and selects it.
   * @param index Index of the stop.
   * @param stop The changed stop.
   */
  function changeStop(index: number, stop: GradientStop): void {
    placeStop(stops.with(index, stop), stop)
  }

  /**
   * Adds a stop in the color of the gradient at its place.
   * @param position Place of the new stop.
   */
  function addStop(position: number): void {
    const stop = getGradientStopAt(stops, position)
    placeStop([...stops, stop], stop)
  }

  /**
   * Removes a stop while more than two are left; the stop before it
   * takes the selection.
   * @param index Index of the stop.
   */
  function removeStop(index: number): void {
    if (!isRemovable) {
      return
    }
    setSelectedIndex(Math.max(index - 1, 0))
    onChange(stops.toSpliced(index, 1))
  }

  /**
   * Row of one stop: position, color and opacity, and a minus.
   * @param stop The stop.
   * @param index Its index in the sorted stops.
   * @returns The row of the stop.
   */
  function renderStopRow(stop: GradientStop, index: number): ReactNode {
    const stopLabel = `${label} stop ${index + 1}`
    const paint = createSolidPaint(stop.color)

    /**
     * Saves the color of the stop from its solid paint.
     * @param nextPaint Changed paint of the stop color.
     */
    function setPaint(nextPaint: Paint): void {
      changeStop(index, { ...stop, color: getPaintColor(nextPaint) })
    }

    return (
      <Row
        key={index}
        isSelected={index === selected}
        remove={
          isRemovable
            ? {
                label: `Remove ${stopLabel}`,
                onRemove: () => removeStop(index),
              }
            : undefined
        }
      >
        <NumberControl
          label={`${stopLabel} position`}
          scrub={false}
          unit="fraction"
          value={stop.position}
          onValueChange={(position) => changeStop(index, { ...stop, position })}
        />
        <PaintControl
          label={`${stopLabel} color`}
          value={paint}
          onChange={setPaint}
        >
          {renderColorEditor(paint, setPaint)}
        </PaintControl>
        <NumberControl
          icon={<Blend size={14} />}
          label={`${stopLabel} opacity`}
          unit="fraction"
          value={stop.opacity}
          onValueChange={(opacity) => changeStop(index, { ...stop, opacity })}
        />
      </Row>
    )
  }

  // ===== JSX RETURN ==========================================================
  return (
    <Group
      title="Stops"
      onAdd={() => addStop(getAddedStopPosition(stops, selected))}
    >
      <GradientBarControl
        label={label}
        selectedIndex={selected}
        stops={stops}
        onAdd={addStop}
        onMove={(index, position) => {
          changeStop(index, { ...stops[index], position })
        }}
        onRemove={removeStop}
        onSelect={setSelectedIndex}
      />
      {stops.map(renderStopRow)}
    </Group>
  )
}

export default GradientStopsGroup
