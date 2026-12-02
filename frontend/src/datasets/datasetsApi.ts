import { get, post } from '@/shared/api/client'

import type { DatasetProfile, DatasetSummary } from '@/shared/api/schema'

export type { DatasetSummary } from '@/shared/api/schema'

export const DEMO_DATASET_ID = 'demo'

export function uploadDataset(file: File): Promise<DatasetSummary> {
  const formData = new FormData()
  formData.append('file', file)
  return post<DatasetSummary>('/datasets', formData)
}

export function fetchDatasetSummary(
  datasetId: string,
): Promise<DatasetSummary> {
  return get<DatasetSummary>(`/datasets/${datasetId}`)
}

export function fetchDatasetProfile(
  datasetId: string,
): Promise<DatasetProfile> {
  return get<DatasetProfile>(`/datasets/${datasetId}/profile`)
}
