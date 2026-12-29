import { DASHBOARD_GRID } from '@/visuals/place'
import GridItem from './GridItem'
import { useEditor } from './useEditor'

import type { CSSProperties, PointerEvent } from 'react'

// ===== CONSTANTS =============================================================
const GRID_STYLE: CSSProperties = {
  gridAutoRows: DASHBOARD_GRID.rowHeight,
  gridTemplateColumns: `repeat(${DASHBOARD_GRID.columns}, minmax(0, 1fr))`,
}

// ===== COMPONENT =============================================================
/**
 * Lays out the visuals of the dashboard on the grid of the page. A press
 * on free space leaves the active visual.
 */
function DashboardGrid() {
  const { dispatch, state } = useEditor()

  /** Leaves the active visual when the grid itself is pressed. */
  function handlePointerDown(event: PointerEvent<HTMLDivElement>): void {
    if (event.target === event.currentTarget) {
      dispatch({ type: 'activeVisual/set', id: null })
    }
  }

  return (
    <div
      className="dashboard-grid"
      style={GRID_STYLE}
      onPointerDown={handlePointerDown}
    >
      {state.dashboard.visuals.map((visual) => (
        <GridItem key={visual.id} place={visual.container} visual={visual} />
      ))}
    </div>
  )
}

export default DashboardGrid
