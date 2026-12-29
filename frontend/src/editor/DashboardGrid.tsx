import { DASHBOARD_GRID } from '@/visuals/place'
import VisualView from '@/visuals/VisualView'
import GridItem from './GridItem'
import { useEditor } from './useEditor'

import type { CSSProperties } from 'react'

// ===== CONSTANTS =============================================================
const GRID_STYLE: CSSProperties = {
  gridAutoRows: DASHBOARD_GRID.rowHeight,
  gridTemplateColumns: `repeat(${DASHBOARD_GRID.columns}, minmax(0, 1fr))`,
}

// ===== COMPONENT =============================================================
/** Lays out the visuals of the dashboard on the grid of the page. */
function DashboardGrid() {
  const { dispatch, state } = useEditor()
  return (
    <div className="dashboard-grid" style={GRID_STYLE}>
      {state.dashboard.visuals.map((visual) => (
        <GridItem key={visual.id} place={visual.container}>
          <VisualView
            visual={visual}
            onSelectData={(selection) => {
              dispatch({ type: 'selection/set', selection })
            }}
          />
        </GridItem>
      ))}
    </div>
  )
}

export default DashboardGrid
