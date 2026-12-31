import { useDraggable } from '@dnd-kit/core'
import { useEffect, useState } from 'react'

import { movePlace, resizePlace } from '@/visuals/place'
import { getVisualDefinition } from '@/visuals/registry'
import VisualView from '@/visuals/VisualView'
import { isEditableTarget } from './commands/isEditableTarget'
import { useEditor } from './useEditor'
import VisualHandles from './VisualHandles'
import VisualMenu from './VisualMenu'

import type {
  CSSProperties,
  KeyboardEvent,
  MouseEvent,
  PointerEvent,
} from 'react'
import type { Place } from '@/shared/blocks/place'
import type { Position } from '@/shared/blocks/position'
import type { ResizeEdges } from '@/visuals/place'
import type { Visual } from '@/visuals/visual'
import type { EditorCommands } from './commands/commands'
import type { DragPayload } from './EditorDnd'

// ===== TYPES =================================================================
type GridItemProps = {
  commands: EditorCommands
  isDragged: boolean
  place: Place
  visual: Visual
}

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
 * view. While a dashboard opens none is active, so nothing moves. It can
 * be dragged anywhere but in a text field or where a chart selects a range.
 * @param props The visual, its place, during a drag the new one, whether
 *   it is dragged, and the commands for its menu.
 */
function GridItem({ commands, isDragged, place, visual }: GridItemProps) {
  const { dispatch, state } = useEditor()
  const { container, id } = visual
  const { minSize, types } = getVisualDefinition(visual.kind)
  const isActive = state.activeVisualId === id
  const [isEditingTitle, setIsEditingTitle] = useState(false)
  const [menuPoint, setMenuPoint] = useState<Position | null>(null)
  const payload: DragPayload = { id, mode: 'move' }
  const {
    listeners,
    node: itemRef,
    setNodeRef,
  } = useDraggable({ data: payload, id })

  useEffect(() => {
    const item = itemRef.current
    if (isActive && item && !item.contains(document.activeElement)) {
      item.focus({ preventScroll: true })
      item.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }, [isActive, itemRef])

  /** Focuses the visual, unless the focus already is on a part of it. */
  function handlePointerDown(event: PointerEvent<HTMLDivElement>): void {
    if (!event.currentTarget.contains(document.activeElement)) {
      event.currentTarget.focus({ preventScroll: true })
    }
  }

  /**
   * Keeps a press that opens a menu, right or with Ctrl on a Mac, from
   * starting a drag or the range selection of a chart.
   * @param event Press on the visual, before any part of it sees it.
   */
  function handleMouseDownCapture(event: MouseEvent): void {
    if (event.button !== 0 || event.ctrlKey) {
      event.stopPropagation()
    }
  }

  /**
   * Arrow keys move the visual, with Shift they resize it. Escape first
   * clears the data selection, then leaves the visual. During a drag all
   * keys rest, shortcuts as well, and Escape only ends the drag.
   * @param event Key press on the visual or a part of it.
   */
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>): void {
    if (isDragged) {
      event.preventDefault()
      return
    }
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

  /** Opens the menu at the pointer, except in a text field. */
  function handleContextMenu(event: MouseEvent): void {
    if (!isEditableTarget(event.target)) {
      event.preventDefault()
      setMenuPoint({ x: event.clientX, y: event.clientY })
    }
  }

  /** Gives the focus back to the visual, so its keys work after an edit. */
  function handleTitleEditingChange(isEditing: boolean): void {
    setIsEditingTitle(isEditing)
    if (!isEditing) {
      itemRef.current?.focus({ preventScroll: true })
    }
  }

  return (
    <>
      <div
        aria-label={types[visual.type].label}
        className={`grid-item ${isActive ? 'is-active' : ''}`}
        ref={setNodeRef}
        role="group"
        style={{
          ...getGridArea(place),
          borderRadius: isActive ? 0 : container.shape.borderRadius,
        }}
        tabIndex={0}
        {...listeners}
        onContextMenu={handleContextMenu}
        onFocus={() => dispatch({ type: 'activeVisual/set', id })}
        onKeyDown={handleKeyDown}
        onMouseDownCapture={handleMouseDownCapture}
        onPointerDown={handlePointerDown}
      >
        <VisualView
          titleEditing={{
            isReady: isActive,
            onChange: (text) => {
              dispatch({
                type: 'visual/update',
                id,
                patch: { title: { text } },
              })
            },
            onEditingChange: handleTitleEditingChange,
          }}
          visual={visual}
          onSelectData={(selection) => {
            dispatch({ type: 'selection/set', selection })
          }}
        />
        {isActive ? (
          <VisualHandles id={id} minSize={minSize} place={place} />
        ) : null}
      </div>
      {isActive && !isDragged && !isEditingTitle ? (
        <VisualMenu
          commands={commands}
          itemRef={itemRef}
          point={menuPoint}
          onClose={() => setMenuPoint(null)}
        />
      ) : null}
    </>
  )
}

export default GridItem
