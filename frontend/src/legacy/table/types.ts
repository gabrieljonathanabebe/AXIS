import type {
  DataField,
  FieldProfile,
  SemanticRole,
} from '@/legacy/datasets/types'

export type { TableSort } from '@/shared/api/schema'

/** A table column with its profile and current (possibly overridden) role. */
export type DataTableColumn = {
  field: DataField
  profileField: FieldProfile | null
  semanticRole: SemanticRole | null
}
