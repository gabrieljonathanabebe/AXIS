import { get, post } from '@/shared/api/client'

import type { DatasetProfile, DatasetSummary } from '@/shared/api/schema'

export type { DatasetSummary } from '@/shared/api/schema'

// ===== CONSTANTS =============================================================
/** Id of the demo dataset the app loads at start. */
export const DEMO_DATASET_ID = 'demo'

// ===== FUNCTIONS =============================================================
/**
 * Uploads a CSV file as a new dataset.
 * @param file CSV file the user chose.
 * @returns Summary of the new dataset: id, name and fields.
 */
export function uploadDataset(file: File): Promise<DatasetSummary> {
  const formData = new FormData()
  formData.append('file', file)
  return post<DatasetSummary>('/datasets', formData)
}

/**
 * Loads the summary of a dataset.
 * @param datasetId Id of the dataset.
 * @returns Its id, name and fields.
 */
export function fetchDatasetSummary(
  datasetId: string,
): Promise<DatasetSummary> {
  return get<DatasetSummary>(`/datasets/${datasetId}`)
}

/**
 * Loads the profile of a dataset: statistics per field.
 * @param datasetId Id of the dataset.
 * @returns Its profile, e.g. counts, ranges and distributions.
 */
export function fetchDatasetProfile(
  datasetId: string,
): Promise<DatasetProfile> {
  return get<DatasetProfile>(`/datasets/${datasetId}/profile`)
}
