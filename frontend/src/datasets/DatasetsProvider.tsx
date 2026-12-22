import { useEffect, useMemo, useState } from 'react'

import {
  DEMO_DATASET_ID,
  fetchDatasetProfile,
  fetchDatasetSummary,
  uploadDataset,
} from './datasetsApi'
import { applySemanticRoleOverrides } from './semanticRoles'
import { DatasetsContext } from './useDatasets'

import type { ReactNode } from 'react'
import type { DatasetSummary } from './datasetsApi'
import type {
  DatasetProfile,
  SemanticRole,
  SemanticRoleOverrides,
} from './types'
import type { LoadedDataset, UseDatasetsResult } from './useDatasets'

// ===== TYPES =================================================================
/** What the backend delivered for a dataset, plus the user's corrections. */
type DatasetEntry = {
  profile: DatasetProfile
  semanticRoleOverrides: SemanticRoleOverrides
  summary: DatasetSummary
}

// ===== HELPERS ===============================================================
/**
 * Loads the profile of a dataset and starts it without corrections.
 * @param summary Summary of the dataset.
 * @returns The entry of the dataset.
 */
async function loadEntry(summary: DatasetSummary): Promise<DatasetEntry> {
  const profile = await fetchDatasetProfile(summary.id)
  return { profile, semanticRoleOverrides: {}, summary }
}

/**
 * Adds a dataset to the list; one with the same id is replaced.
 * @param entries Datasets so far.
 * @param entry Dataset to add.
 * @returns The list with the dataset at its end.
 */
function addEntry(
  entries: DatasetEntry[],
  entry: DatasetEntry,
): DatasetEntry[] {
  return [
    ...entries.filter((current) => current.summary.id !== entry.summary.id),
    entry,
  ]
}

/**
 * Corrects the role of a field; the detected role again drops the correction.
 * @param entry Dataset of the field.
 * @param fieldName Name of the field.
 * @param role Role the user chose.
 * @returns The dataset with its new corrections.
 */
function setEntryRole(
  entry: DatasetEntry,
  fieldName: string,
  role: SemanticRole,
): DatasetEntry {
  const field = entry.profile.fields.find(
    (profileField) => profileField.name === fieldName,
  )
  if (!field) {
    return entry
  }
  const overrides = { ...entry.semanticRoleOverrides }
  if (role === field.semantic_role) {
    delete overrides[fieldName]
  } else {
    overrides[fieldName] = role
  }
  return { ...entry, semanticRoleOverrides: overrides }
}

/**
 * Turns an entry into the dataset the app reads, with the roles applied.
 * @param entry Dataset as loaded, with its corrections.
 * @returns The dataset with id, name and corrected fields.
 */
function toLoadedDataset(entry: DatasetEntry): LoadedDataset {
  const { fields, id, name } = entry.summary
  return {
    dataset: {
      fields: applySemanticRoleOverrides(fields, entry.semanticRoleOverrides),
      id,
      name,
    },
    profile: entry.profile,
    semanticRoleOverrides: entry.semanticRoleOverrides,
  }
}

// ===== COMPONENT =============================================================
/**
 * Holds every dataset of the app and loads the demo dataset at start, so
 * both workspaces read the same list.
 * @param props.children The app below it.
 */
export function DatasetsProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<DatasetEntry[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let isCancelled = false

    fetchDatasetSummary(DEMO_DATASET_ID)
      .then(loadEntry)
      .then((entry) => {
        if (!isCancelled) {
          setEntries((current) => addEntry(current, entry))
        }
      })
      .catch(() => {
        if (!isCancelled) {
          setError('Failed to load demo dataset.')
        }
      })
      .finally(() => {
        if (!isCancelled) {
          setIsLoading(false)
        }
      })

    return () => {
      isCancelled = true
    }
  }, [])

  const datasets = useMemo(() => entries.map(toLoadedDataset), [entries])

  /**
   * Uploads a CSV file and adds it to the datasets. On failure the error
   * names the reason from the backend, e.g. "The file has no data rows."
   * @param file CSV file the user chose.
   * @returns Id of the new dataset, or null if the upload failed.
   */
  async function uploadFile(file: File): Promise<string | null> {
    setIsLoading(true)
    setError(null)
    try {
      const entry = await loadEntry(await uploadDataset(file))
      setEntries((current) => addEntry(current, entry))
      return entry.summary.id
    } catch (uploadError) {
      const reason =
        uploadError instanceof Error ? ` ${uploadError.message}` : ''
      setError(`Failed to upload dataset.${reason}`)
      return null
    } finally {
      setIsLoading(false)
    }
  }

  /** Corrects the role of a field in one dataset. */
  function setSemanticRole(
    datasetId: string,
    fieldName: string,
    role: SemanticRole,
  ): void {
    setEntries((current) =>
      current.map((entry) =>
        entry.summary.id === datasetId
          ? setEntryRole(entry, fieldName, role)
          : entry,
      ),
    )
  }

  const result: UseDatasetsResult = {
    datasets,
    error,
    isLoading,
    setSemanticRole,
    uploadFile,
  }
  return <DatasetsContext value={result}>{children}</DatasetsContext>
}
