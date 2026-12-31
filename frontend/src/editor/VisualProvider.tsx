import { useMemo } from 'react'

import { useDatasets } from '@/datasets/useDatasets'
import { resolveStyle } from '@/style/resolveStyle'
import { VisualContext } from '@/visuals/definition/VisualContext'
import { useEditor } from './useEditor'

import type { ReactNode } from 'react'

/**
 * Gives the canvas and the inspector what a visual reads around it: the
 * datasets, the style of the dashboard and the data selection.
 * @param props The panels of the Dashboards workspace.
 */
function VisualProvider({ children }: { children: ReactNode }) {
  const { dashboard, selection } = useEditor().state
  const { datasets } = useDatasets()
  const style = useMemo(() => resolveStyle(dashboard.style), [dashboard.style])
  const environment = useMemo(() => {
    return {
      datasets: datasets.map(({ dataset }) => dataset),
      selection,
      style,
    }
  }, [datasets, selection, style])
  return <VisualContext value={environment}>{children}</VisualContext>
}

export default VisualProvider
