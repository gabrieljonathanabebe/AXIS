import { useDndMonitor } from '@dnd-kit/core'
import { useRef, useState } from 'react'

import { mergePatch } from '@/shared/mergePatch'
import { getResizeCursor } from '@/shared/ui/display/getResizeCursor'
import { DASHBOARD_GRID, dragPlace, getResizeRoom } from '@/visuals/place'
import { getVisualDefinition } from '@/visuals/registry'
import { findVisual } from '@/visuals/visual'
import GridItem from './GridItem'
import { useEditor } from './useEditor'

import type { DragMoveEvent } from '@dnd-kit/core'
import type { CSSProperties, PointerEvent } from 'react'
import type { Place } from '@/shared/blocks/place'
import type { EditorCommands } from './commands/commands'
import type { DragPayload } from './EditorDnd'

// ===== TYPES =================================================================
type DashboardGridProps = { commands: EditorCommands }

/** A drag under way: the place the visual gets on release, and the cursor. */
type PlacePreview = { cursor: string; id: string; place: Place }

// ===== CONSTANTS =============================================================
const GRID_STYLE: CSSProperties = {
  gridAutoRows: DASHBOARD_GRID.rowHeight,
  gridTemplateColumns: `repeat(${DASHBOARD_GRID.columns}, minmax(0, 1fr))`,
}

// ===== COMPONENT =============================================================
/**
 * Lays out the visuals of the dashboard on the grid of the page. A drag
 * shows the new place at once and saves it on release, as one undo step. A
 * press on free space leaves the active visual.
 * @param props The commands, for the menu of a visual.
 */
function DashboardGrid({ commands }: DashboardGridProps) {
  const { dispatch, state } = useEditor()
  const { visuals } = state.dashboard
  const [preview, setPreview] = useState<PlacePreview | null>(null)
  const gridRef = useRef<HTMLDivElement | null>(null)

  /**
   * Turns the way of the pointer into the place a visual gets on release.
   * @param event Drag with its way in pixels.
   * @returns The visual with its new place, or null for another drag.
   */
  function createPreview({
    active,
    delta,
  }: DragMoveEvent): PlacePreview | null {
    const payload = active.data.current as DragPayload | undefined
    const visual = findVisual(visuals, payload?.id ?? null)
    if (!payload || !visual || !gridRef.current) {
      return null
    }
    const { mode } = payload
    const { minSize } = getVisualDefinition(visual.kind)
    const columnWidth = gridRef.current.clientWidth / DASHBOARD_GRID.columns
    const cells = {
      x: Math.round(delta.x / columnWidth),
      y: Math.round(delta.y / DASHBOARD_GRID.rowHeight),
    }
    const place = dragPlace(visual.container, mode, cells, minSize)
    return {
      cursor:
        mode === 'move'
          ? 'grabbing'
          : getResizeCursor(mode, getResizeRoom(place, mode, minSize)),
      id: visual.id,
      place,
    }
  }

  useDndMonitor({
    onDragCancel: () => setPreview(null),
    onDragEnd: (event) => {
      const last = createPreview(event)
      setPreview(null)
      if (last) {
        const { id, place } = last
        dispatch({ type: 'visual/update', id, patch: { container: place } })
      }
    },
    onDragMove: (event) => {
      const next = createPreview(event)
      setPreview((current) => {
        return current && next ? mergePatch(current, next) : next
      })
    },
  })

  /** Leaves the active visual when the grid itself is pressed. */
  function handlePointerDown(event: PointerEvent<HTMLDivElement>): void {
    if (event.target === event.currentTarget) {
      dispatch({ type: 'activeVisual/set', id: null })
    }
  }

  return (
    <div
      className="dashboard-grid"
      ref={gridRef}
      style={GRID_STYLE}
      onPointerDown={handlePointerDown}
    >
      {visuals.map((visual) => {
        const isDragged = preview?.id === visual.id
        return (
          <GridItem
            commands={commands}
            isDragged={isDragged}
            key={visual.id}
            place={isDragged ? preview.place : visual.container}
            visual={visual}
          />
        )
      })}
      {preview ? (
        <div className="drag-cover" style={{ cursor: preview.cursor }} />
      ) : null}
    </div>
  )
}

export default DashboardGrid
