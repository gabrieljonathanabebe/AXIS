import { Calendar, CaseUpper, Hash, IdCard } from 'lucide-react'

import { getSemanticRole } from './semanticRoles'

import type { LucideIcon } from 'lucide-react'
import type {
  DataField,
  FieldProfile,
  SemanticRole,
  SemanticRoleOverrides,
} from './types'

// ===== TYPES =================================================================
/** Key of a field group; one per semantic role. */
type FieldGroupKey = 'dimensions' | 'identifiers' | 'measures' | 'time'

/** A group of the data tree: name, icon and whether it starts open. */
export type FieldGroupDefinition = {
  key: FieldGroupKey
  label: string
  icon: LucideIcon
  defaultOpen: boolean
}

/** A field group with its fields, e.g. all measures of a dataset. */
export type FieldGroup<TField = DataField> = FieldGroupDefinition & {
  fields: TField[]
}

// ===== CONSTANTS =============================================================
/** The field groups in the order the data tree lists them. */
const fieldGroupDefinitions: FieldGroupDefinition[] = [
  { key: 'measures', label: 'Measures', icon: Hash, defaultOpen: true },
  {
    key: 'dimensions',
    label: 'Dimensions',
    icon: CaseUpper,
    defaultOpen: true,
  },
  { key: 'time', label: 'Time', icon: Calendar, defaultOpen: true },
  {
    key: 'identifiers',
    label: 'Identifiers',
    icon: IdCard,
    defaultOpen: false,
  },
]

/** Group of each semantic role. */
const fieldGroupKeyBySemanticRole: Record<SemanticRole, FieldGroupKey> = {
  dimension: 'dimensions',
  identifier: 'identifiers',
  measure: 'measures',
  temporal: 'time',
}

// ===== FUNCTIONS =============================================================
/**
 * Sorts fields into the field groups, in group order; empty groups drop.
 * @param fields Fields to sort, from a dataset or its profile.
 * @param getKey Group of a field, or null to leave it out.
 * @returns The groups that hold at least one field.
 */
function groupByFieldGroup<TField>(
  fields: TField[],
  getKey: (field: TField) => FieldGroupKey | null,
): FieldGroup<TField>[] {
  return fieldGroupDefinitions
    .map((definition) => ({
      ...definition,
      fields: fields.filter((field) => getKey(field) === definition.key),
    }))
    .filter((group) => group.fields.length > 0)
}

/** Group of a field with the given role. */
function getFieldGroupKey(role: SemanticRole): FieldGroupKey {
  return fieldGroupKeyBySemanticRole[role]
}

/**
 * Finds the group of a semantic role, e.g. "Measures" for a measure.
 * @param role Semantic role of a field.
 * @returns Name, icon and open state of its group.
 */
export function getFieldGroupDefinition(
  role: SemanticRole,
): FieldGroupDefinition {
  const key = getFieldGroupKey(role)
  return fieldGroupDefinitions.find((definition) => definition.key === key)!
}

/**
 * Sorts the fields of a dataset into groups by their corrected role.
 * @param fields Fields of the dataset.
 * @param profileFields Profile of the fields, with the detected roles.
 * @param overrides Corrected roles, keyed by field name.
 * @returns The groups that hold at least one field.
 */
export function groupFields(
  fields: DataField[],
  profileFields: FieldProfile[],
  overrides: SemanticRoleOverrides,
): FieldGroup[] {
  const profileFieldsByName = new Map(
    profileFields.map((field) => [field.name, field]),
  )
  return groupByFieldGroup(fields, (field) => {
    const profileField = profileFieldsByName.get(field.name)
    return profileField
      ? getFieldGroupKey(getSemanticRole(profileField, overrides))
      : null
  })
}

/**
 * Sorts the profiles of fields into groups by their corrected role.
 * @param fields Profiles of the fields.
 * @param overrides Corrected roles, keyed by field name.
 * @returns The groups that hold at least one field.
 */
export function groupFieldProfiles(
  fields: FieldProfile[],
  overrides: SemanticRoleOverrides,
): FieldGroup<FieldProfile>[] {
  return groupByFieldGroup(fields, (field) =>
    getFieldGroupKey(getSemanticRole(field, overrides)),
  )
}
