import { useEffect, useRef } from 'react'

import { getColorCss } from '@/legacy/shared/colorValue'
import { getGradientStopsCss } from '@/legacy/shared/paint'
import SwatchButton from '@/shared/ui/primitives/SwatchButton'

import type { CSSProperties, KeyboardEvent, PointerEvent } from 'react'
import type { GradientStop } from '@/legacy/shared/paint'

// ===== TYPES =================================================================
type GradientBarControlProps = {
  label: string
  selectedIndex: number
  stops: GradientStop[]
  onAdd: (position: number) => void
  onMove: (index: number, position: number) => void
  onRemove: (index: number) => void
  onSelect: (index: number) => void
}

// ===== CONSTANTS =============================================================
/** Step of the arrow keys on a handle, 1 %; with Shift ten steps. */
const KEY_STEP = 0.01

// ===== HELPERS ===============================================================
/**
 * Keeps a place on the gradient within its ends, rounded to whole
 * percent, e.g. 1.034 → 1.
 * @param share Place from 0 to 1, possibly beyond.
 * @returns Position of a stop.
 */
function toStopPosition(share: number): number {
  return Math.round(Math.min(Math.max(share, 0), 1) * 100) / 100
}

/**
 * Place of the pointer on the bar, from 0 at its left to 1 at its right,
 * rounded to whole percent.
 * @param event Pointer event on the bar or a handle.
 * @param bar The bar the place is measured on.
 * @returns Position of a stop at the pointer.
 */
function getPointerPosition(event: PointerEvent, bar: HTMLElement): number {
  const { left, width } = bar.getBoundingClientRect()
  return toStopPosition((event.clientX - left) / width)
}

// ===== COMPONENT =============================================================
/**
 * The gradient as a bar with one handle per stop, as in Figma: dragging a
 * handle moves its stop, a click on the bar adds a stop there, arrow keys
 * move the selected stop by 1 % (Shift 10 %) and Delete removes it. The
 * selected handle carries a ring. Handles keep their place in the list,
 * not their stop, so the focus moves along when the selected stop passes
 * another and a drag or key press goes on with the same stop.
 * @param props Name, sorted stops, selected stop and handlers.
 */
function GradientBarControl({
  label,
  selectedIndex,
  stops,
  onAdd,
  onMove,
  onRemove,
  onSelect,
}: GradientBarControlProps) {
  const barRef = useRef<HTMLDivElement>(null)
  const handleRefs = useRef<(HTMLButtonElement | null)[]>([])
  const style = {
    '--gradient-stops': getGradientStopsCss(stops),
  } as CSSProperties

  useEffect(() => {
    const bar = barRef.current
    if (bar?.contains(document.activeElement)) {
      handleRefs.current[selectedIndex]?.focus()
    }
  }, [selectedIndex])

  /**
   * Adds a stop where the bar itself is pressed; a press on a handle
   * selects that handle instead.
   * @param event Pointer down on the bar.
   */
  function handleBarPointerDown(event: PointerEvent<HTMLDivElement>): void {
    if (event.target === barRef.current && event.button === 0) {
      onAdd(getPointerPosition(event, event.currentTarget))
    }
  }

  /**
   * Selects a handle and keeps the pointer for its drag.
   * @param event Pointer down on the handle.
   * @param index Index of its stop.
   */
  function handleHandlePointerDown(
    event: PointerEvent<HTMLButtonElement>,
    index: number,
  ): void {
    if (event.button !== 0) {
      return
    }
    event.currentTarget.setPointerCapture(event.pointerId)
    onSelect(index)
  }

  /**
   * Moves the selected stop with a dragged handle.
   * @param event Pointer move on the handle that holds the pointer.
   */
  function handleHandlePointerMove(
    event: PointerEvent<HTMLButtonElement>,
  ): void {
    const bar = barRef.current
    if (bar && event.currentTarget.hasPointerCapture(event.pointerId)) {
      onMove(selectedIndex, getPointerPosition(event, bar))
    }
  }

  /**
   * Moves the selected stop with the arrow keys or removes it.
   * @param event Key down on a handle.
   */
  function handleHandleKeyDown(event: KeyboardEvent<HTMLButtonElement>): void {
    const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key]
    if (direction !== undefined) {
      event.preventDefault()
      const step = KEY_STEP * (event.shiftKey ? 10 : 1)
      const position = stops[selectedIndex].position + direction * step
      onMove(selectedIndex, toStopPosition(position))
    }
    if (event.key === 'Delete' || event.key === 'Backspace') {
      event.preventDefault()
      onRemove(selectedIndex)
    }
  }

  return (
    <div
      ref={barRef}
      className="gradient-bar"
      style={style}
      onPointerDown={handleBarPointerDown}
    >
      {stops.map((stop, index) => (
        <SwatchButton
          key={index}
          ref={(element) => {
            handleRefs.current[index] = element
          }}
          aria-valuemax={100}
          aria-valuemin={0}
          aria-valuenow={Math.round(stop.position * 100)}
          className={`gradient-bar-handle ${index === selectedIndex ? 'is-selected' : ''}`}
          color={getColorCss(stop.color, stop.opacity)}
          label={`${label} stop ${index + 1}`}
          role="slider"
          style={{ '--stop-position': stop.position } as CSSProperties}
          onFocus={() => onSelect(index)}
          onKeyDown={handleHandleKeyDown}
          onPointerDown={(event) => handleHandlePointerDown(event, index)}
          onPointerMove={handleHandlePointerMove}
        />
      ))}
    </div>
  )
}

export default GradientBarControl
