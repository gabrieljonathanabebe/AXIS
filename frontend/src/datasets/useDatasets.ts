import { createContext, use } from 'react'

import type {
  Dataset,
  DatasetProfile,
  SemanticRole,
  SemanticRoleOverrides,
} from './types'

// ===== TYPES =================================================================
/** A dataset of the app with its profile and the user's role corrections. */
export type LoadedDataset = {
  dataset: Dataset
  profile: DatasetProfile
  semanticRoleOverrides: SemanticRoleOverrides
}

/** The datasets of the app and how to change them. */
export type UseDatasetsResult = {
  datasets: LoadedDataset[]
  error: string | null
  isLoading: boolean
  setSemanticRole: (
    datasetId: string,
    fieldName: string,
    role: SemanticRole,
  ) => void
  uploadFile: (file: File) => Promise<string | null>
}

// ===== CONTEXT ===============================================================
/** Datasets of the app, provided by `DatasetsProvider` around both workspaces. */
export const DatasetsContext = createContext<UseDatasetsResult | null>(null)

/**
 * Reads the datasets of the app; both workspaces share the same list.
 * @returns Datasets, loading state and the functions that change them.
 */
export function useDatasets(): UseDatasetsResult {
  const result = use(DatasetsContext)
  if (!result) {
    throw new Error('useDatasets needs a DatasetsProvider above it.')
  }
  return result
}
