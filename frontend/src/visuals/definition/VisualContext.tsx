import { createContext } from 'react'

import type { Dataset } from '@/datasets/types'
import type { DataSelection } from '@/queries/selection/dataSelection'
import type { ResolvedStyle } from '@/style/resolveStyle'

/** What the content of a visual reads around it. */
type VisualEnvironment = {
  datasets: Dataset[]
  selection: DataSelection | null
  style: ResolvedStyle
}

/**
 * Read-only environment of a visual's content: all datasets, the resolved
 * style and the data selection; the editor provides it around the canvas.
 */
export const VisualContext = createContext<VisualEnvironment | null>(null)
