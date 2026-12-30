import {
  DndContext,
  getClientRect,
  MouseSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'

import { findCanvas } from './findCanvas'

import type { ReactNode } from 'react'
import type { PlaceMode } from '@/visuals/place'

// ===== TYPES =================================================================
/** What a drag carries: the visual that is moved or resized, and how. */
export type DragPayload = { id: string; mode: PlaceMode }

type EditorDndProps = { children: ReactNode }

// ===== CONSTANTS =============================================================
/** Pixels the pointer moves until a press is a drag, below it is a click. */
const DRAG_DISTANCE = 5

/**
 * Dragging near the top or bottom scrolls the page: up to `acceleration`
 * pixels every `interval` milliseconds, never sideways.
 */
const AUTO_SCROLL = {
  acceleration: 5,
  interval: 16,
  threshold: { x: 0, y: 0.1 },
}

/**
 * Measures the canvas in place of a visual on it. The visual moves with the
 * preview of its place, and dnd-kit would take that off the way of the
 * pointer; the canvas stays where it is.
 */
const MEASURING = {
  draggable: {
    measure: (element: HTMLElement) => {
      return getClientRect(findCanvas(element) ?? element)
    },
  },
}

// ===== COMPONENT =============================================================
/**
 * Lets the parts of the editor be dragged. A press stays a click until the
 * pointer has moved; after a drag no click reaches what lies below.
 * @param props The Dashboards workspace.
 */
function EditorDnd({ children }: EditorDndProps) {
  const sensors = useSensors(
    useSensor(MouseSensor, {
      activationConstraint: { distance: DRAG_DISTANCE },
    }),
  )
  return (
    <DndContext
      autoScroll={AUTO_SCROLL}
      measuring={MEASURING}
      sensors={sensors}
    >
      {children}
    </DndContext>
  )
}

export default EditorDnd
