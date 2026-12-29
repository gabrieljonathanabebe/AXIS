import type { CSSProperties, ReactNode } from 'react'
import type { Place } from '@/shared/blocks/place'

// ===== TYPES =================================================================
type GridItemProps = { children: ReactNode; place: Place }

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
 * Puts a visual at its place in the grid.
 * @param props Place in cells and the visual.
 */
function GridItem({ children, place }: GridItemProps) {
  return (
    <div className="grid-item" style={getGridArea(place)}>
      {children}
    </div>
  )
}

export default GridItem
