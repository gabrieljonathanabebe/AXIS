import { use } from 'react'

import { VisualContext } from './VisualContext'

import type { Dataset } from '@/datasets/types'
import type { DataSelection } from '@/queries/selection/dataSelection'
import type { ResolvedStyle } from '@/style/resolveStyle'

/** What one visual reads around it: of all datasets only its own. */
type OwnEnvironment = {
  dataset: Dataset | null
  selection: DataSelection | null
  style: ResolvedStyle
}

/**
 * Reads what stands around a visual, the same for every kind.
 * @param datasetId Dataset the visual reads, or null without one.
 * @returns Its dataset, null while there is none; selection and style.
 * @throws Error without a `VisualContext` around the visual.
 */
export function useVisualEnvironment(datasetId: string | null): OwnEnvironment {
  const environment = use(VisualContext)
  if (!environment) {
    throw new Error('A visual needs a VisualContext around it.')
  }
  const { datasets, selection, style } = environment
  const dataset = datasets.find(({ id }) => id === datasetId) ?? null
  return { dataset, selection, style }
}
