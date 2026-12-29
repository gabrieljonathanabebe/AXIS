import { useEffect, useRef } from 'react'

import { movePlace, resizePlace } from '@/visuals/place'
import { getVisualDefinition } from '@/visuals/registry'
import VisualView from '@/visuals/VisualView'
import { useEditor } from './useEditor'

import type { CSSProperties, KeyboardEvent, PointerEvent } from 'react'
import type { Place } from '@/shared/blocks/place'
import type { Position } from '@/shared/blocks/position'
import type { ResizeEdges } from '@/visuals/place'
import type { Visual } from '@/visuals/visual'

// ===== TYPES =================================================================
type GridItemProps = { place: Place; visual: Visual }

// ===== CONSTANTS =============================================================
/** Cells an arrow key moves a visual, or its corner with Shift. */
const ARROW_KEY_DELTAS: Partial<Record<string, Position>> = {
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  ArrowUp: { x: 0, y: -1 },
}

/** The keyboard resizes at the bottom right corner. */
const KEYBOARD_EDGES: ResizeEdges = {
  bottom: true,
  left: false,
  right: true,
  top: false,
}

// ===== HELPERS ===============================================================
/** Cells of the grid a place covers, as CSS; grid lines count from 1. */
function getGridArea({ position, size }: Place): CSSProperties {
  return {
    gridColumn: `${position.x + 1} / span ${size.width}`,
    gridRow: `${position.y + 1} / span ${size.height}`,
  }
}

// ===== COMPONENT =============================================================
/**
 * A visual on the grid, ready to edit. Focus and activation go together:
 * a press or Tab focuses it and so makes it active, and one that becomes
 * active in another way, e.g. a new one, takes the focus and scrolls into
 * view. While a dashboard opens none is active, so nothing moves.
 * @param props The visual and its place, during a drag the new one.
 */
function GridItem({ place, visual }: GridItemProps) {
  const itemRef = useRef<HTMLDivElement | null>(null)
  const { dispatch, state } = useEditor()
  const { container, id } = visual
  const { minSize, types } = getVisualDefinition(visual.kind)
  const isActive = state.activeVisualId === id

  useEffect(() => {
    const item = itemRef.current
    if (isActive && item && !item.contains(document.activeElement)) {
      item.focus({ preventScroll: true })
      item.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }, [isActive])

  /** Focuses the visual, unless the focus already is on a part of it. */
  function handlePointerDown(event: PointerEvent<HTMLDivElement>): void {
    if (!event.currentTarget.contains(document.activeElement)) {
      event.currentTarget.focus({ preventScroll: true })
    }
  }

  /**
   * Arrow keys move the visual, with Shift they resize it. Escape first
   * clears the data selection, then leaves the visual.
   * @param event Key press on the visual or a part of it.
   */
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>): void {
    const delta = ARROW_KEY_DELTAS[event.key]
    if (delta) {
      event.preventDefault()
      const nextPlace = event.shiftKey
        ? resizePlace(container, delta, KEYBOARD_EDGES, minSize)
        : movePlace(container, delta)
      dispatch({ type: 'visual/update', id, patch: { container: nextPlace } })
    } else if (event.key === 'Escape' && state.selection) {
      dispatch({ type: 'selection/set', selection: null })
    } else if (event.key === 'Escape') {
      dispatch({ type: 'activeVisual/set', id: null })
      if (event.target instanceof HTMLElement) {
        event.target.blur()
      }
    }
  }

  /** Gives the focus back to the visual, so its keys work after an edit. */
  function handleTitleEditingChange(isEditing: boolean): void {
    if (!isEditing) {
      itemRef.current?.focus({ preventScroll: true })
    }
  }

  return (
    <div
      aria-label={types[visual.type].label}
      className={`grid-item ${isActive ? 'is-active' : ''}`}
      ref={itemRef}
      role="group"
      style={{
        ...getGridArea(place),
        borderRadius: container.shape.borderRadius,
      }}
      tabIndex={0}
      onFocus={() => dispatch({ type: 'activeVisual/set', id })}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
    >
      <VisualView
        titleEditing={{
          isReady: isActive,
          onChange: (text) => {
            dispatch({ type: 'visual/update', id, patch: { title: { text } } })
          },
          onEditingChange: handleTitleEditingChange,
        }}
        visual={visual}
        onSelectData={(selection) => {
          dispatch({ type: 'selection/set', selection })
        }}
      />
    </div>
  )
}

export default GridItem
