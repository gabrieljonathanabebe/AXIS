import type {
  DimensionStatistics,
  Field,
  MeasureStatistics,
  SemanticRole,
  TemporalStatistics,
} from '@/shared/api/schema'

export type {
  DatasetProfile,
  FieldProfile,
  PhysicalType,
  SemanticRole,
} from '@/shared/api/schema'

// ===== FIELD =================================================================
/**
 * What the app needs to work with a field: name, physical type,
 * (possibly overridden) semantic role and native time grain.
 */
export type DataField = Field

/** User corrections of the detected semantic role, keyed by field name. */
export type SemanticRoleOverrides = Record<string, SemanticRole>

// ===== DATASET ===============================================================
/**
 * A loaded dataset: id, name and fields with the user's roles applied;
 * rows stay in the backend.
 */
export type Dataset = {
  fields: DataField[]
  id: string
  name: string
}

/** A single row as returned by table and points queries. */
export type DataRow = Record<string, DataValue>

/** A cell of a row; booleans arrive as true or false, not as text. */
export type DataValue = string | number | boolean | null

// ===== PROFILE ===============================================================
/** Statistics of a field; which kind follows its role. */
export type FieldStatistics =
  MeasureStatistics | DimensionStatistics | TemporalStatistics

/** Tab of the Datasets workspace: the profile or the rows of a dataset. */
export type DatasetTab = 'profile' | 'table'
