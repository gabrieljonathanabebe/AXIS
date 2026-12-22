import type {
  DataField,
  FieldProfile,
  PhysicalType,
  SemanticRole,
  SemanticRoleOverrides,
} from './types'

// ===== CONSTANTS =============================================================
/** Display name of each semantic role, e.g. in the role menu of a field. */
export const semanticRoleLabels: Record<SemanticRole, string> = {
  dimension: 'Dimension',
  identifier: 'Identifier',
  measure: 'Measure',
  temporal: 'Temporal',
}

/** Roles a user may assign per physical type, in field-group order. */
const semanticRolesByPhysicalType: Record<PhysicalType, SemanticRole[]> = {
  boolean: ['dimension'],
  date: ['temporal', 'dimension'],
  datetime: ['temporal', 'dimension'],
  float: ['measure', 'dimension', 'identifier'],
  integer: ['measure', 'dimension', 'identifier'],
  string: ['dimension', 'identifier'],
}

// ===== FUNCTIONS =============================================================
/**
 * Applies the user's role corrections to the fields of a dataset.
 * @param fields Fields as the backend detected them.
 * @param overrides Corrected roles, keyed by field name.
 * @returns The fields with their corrected roles.
 */
export function applySemanticRoleOverrides(
  fields: DataField[],
  overrides: SemanticRoleOverrides,
): DataField[] {
  return fields.map((field) => ({
    ...field,
    semantic_role: overrides[field.name] ?? field.semantic_role,
  }))
}

/**
 * Lists the roles a user may give a field, e.g. no measure for text.
 * @param field Profile of the field.
 * @returns The roles of its physical type; a detected role outside them
 *   comes first.
 */
export function getAllowedSemanticRoles(field: FieldProfile): SemanticRole[] {
  const roles = semanticRolesByPhysicalType[field.physical_type]
  return roles.includes(field.semantic_role)
    ? roles
    : [field.semantic_role, ...roles]
}

/**
 * Reads the role of a field, corrected by the user if they did.
 * @param field Profile of the field.
 * @param overrides Corrected roles, keyed by field name.
 * @returns The corrected or the detected role.
 */
export function getSemanticRole(
  field: FieldProfile,
  overrides: SemanticRoleOverrides,
): SemanticRole {
  return overrides[field.name] ?? field.semantic_role
}

/**
 * Whether a field holds dates; decided by the physical type, since only
 * dates can be truncated, whatever role the field has.
 * @param field Field of the dataset.
 * @returns True for date and datetime fields.
 */
export function isDateField(field: DataField): boolean {
  return field.physical_type === 'date' || field.physical_type === 'datetime'
}

/**
 * Whether a field holds categories, e.g. a country but not a date.
 * @param field Field of the dataset.
 * @returns True for text and boolean fields.
 */
export function isCategoryField(field: DataField): boolean {
  return field.physical_type === 'string' || field.physical_type === 'boolean'
}
