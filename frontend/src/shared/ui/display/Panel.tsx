import { Activity, useId } from 'react'

import { useScrub } from '@/shared/ui/controls/useScrub'
import { boundNumber } from '@/shared/ui/primitives/inputDraft'
import { getResizeCursor } from './getResizeCursor'

import type { KeyboardEvent, ReactNode } from 'react'

// ===== TYPES =================================================================
/** Edge of the workspace a panel sits at. */
type PanelSide = 'end' | 'start'

/** Width of a panel and whether it shows, with what changes them. */
export type PanelLayout = {
  defaultWidth: number
  isCollapsed: boolean
  width: number
  setWidth: (width: number) => void
  toggle: () => void
}

type PanelProps = {
  children: ReactNode
  label: string
  layout: PanelLayout
  side: PanelSide
}

// ===== CONSTANTS =============================================================
/** Pixels an arrow key moves the handle. */
const KEY_STEP = 8

const WIDTH_BOUNDS = { max: 360, min: 228 }

// ===== COMPONENT =============================================================
/**
 * Area beside the content of a workspace. The handle on its inner edge
 * changes only this panel: by dragging, with the arrow keys, Home and End;
 * a double click brings back the default width. A collapsed panel is
 * hidden as a whole and keeps its width and content.
 * @param props Content, name, layout and side.
 */
function Panel({ children, label, layout, side }: PanelProps) {
  const id = useId()
  const { defaultWidth, isCollapsed, setWidth, width } = layout
  const isStart = side === 'start'
  // Moving right widens a panel at the start and narrows one at the end.
  const direction = isStart ? 1 : -1
  const canGrow = width < WIDTH_BOUNDS.max
  const canShrink = width > WIDTH_BOUNDS.min
  const cursor = getResizeCursor({
    left: isStart ? canShrink : canGrow,
    right: isStart ? canGrow : canShrink,
  })
  const scrubHandlers = useScrub({
    bounds: WIDTH_BOUNDS,
    pixelsPerStep: direction,
    startValue: width,
    onValueChange: setWidth,
  })

  /**
   * Moves the handle by keyboard; other keys keep their meaning.
   * @param event Key press on the handle.
   */
  function handleKeyDown(event: KeyboardEvent): void {
    const widths: Partial<Record<string, number>> = {
      ArrowLeft: width - direction * KEY_STEP,
      ArrowRight: width + direction * KEY_STEP,
      End: WIDTH_BOUNDS.max,
      Home: WIDTH_BOUNDS.min,
    }
    const nextWidth = widths[event.key]
    if (nextWidth !== undefined) {
      event.preventDefault()
      setWidth(boundNumber(nextWidth, WIDTH_BOUNDS))
    }
  }

  return (
    <Activity mode={isCollapsed ? 'hidden' : 'visible'}>
      <aside
        aria-label={label}
        className="panel"
        data-side={side}
        id={id}
        style={{ width }}
      >
        {children}
        <div
          {...scrubHandlers}
          aria-controls={id}
          aria-label={`Resize ${label}`}
          aria-orientation="vertical"
          aria-valuemax={WIDTH_BOUNDS.max}
          aria-valuemin={WIDTH_BOUNDS.min}
          aria-valuenow={width}
          className="panel-handle"
          role="separator"
          style={{ cursor }}
          tabIndex={0}
          onDoubleClick={() => setWidth(defaultWidth)}
          onKeyDown={handleKeyDown}
        />
      </aside>
    </Activity>
  )
}

export default Panel
