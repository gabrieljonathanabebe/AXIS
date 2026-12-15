import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react'

import { createDistributionBars } from '@/legacy/datasets/fieldDistribution'
import { getFieldGroupDefinition } from '@/legacy/datasets/fieldGroups'
import { semanticRoleLabels } from '@/legacy/datasets/semanticRoles'
import MiniHistogram from '@/legacy/shared/ui/display/MiniHistogram'
import IconBadge from '@/shared/ui/display/IconBadge'
import DataTableFilterControl from './DataTableFilterControl'

import type { LucideIcon } from 'lucide-react'
import type {
  DataField,
  FieldProfile,
  SemanticRole,
} from '@/legacy/datasets/types'
import type { QueryFilter, SortDirection } from '@/legacy/queries/types'
import type { HistogramBar } from '@/legacy/shared/ui/display/MiniHistogram'

// ===== TYPES =================================================================
type DataTableColumnHeaderProps = {
  datasetId: string | null
  field: DataField
  filter: QueryFilter | null
  profileField: FieldProfile | null
  rowCount: number
  semanticRole: SemanticRole | null
  sortDirection: SortDirection | null
  onFilterChange: (filter: QueryFilter | null) => void
  onSort: () => void
}

// ===== CONSTANTS =============================================================
const sortIconByDirection: Record<SortDirection, LucideIcon> = {
  asc: ArrowUp,
  desc: ArrowDown,
}

const ariaSortByDirection = {
  asc: 'ascending',
  desc: 'descending',
} as const satisfies Record<SortDirection, string>

// ===== HELPERS ===============================================================
// Statistics follow the detected role; after an override they no longer fit.
function createColumnBars(
  profileField: FieldProfile | null,
  semanticRole: SemanticRole | null,
  rowCount: number,
): HistogramBar[] {
  if (!profileField || profileField.statistics?.kind !== semanticRole) {
    return []
  }
  return createDistributionBars(profileField, rowCount)
}

// ===== COMPONENT =============================================================
function DataTableColumnHeader({
  datasetId,
  field,
  filter,
  profileField,
  rowCount,
  semanticRole,
  sortDirection,
  onFilterChange,
  onSort,
}: DataTableColumnHeaderProps) {
  const Icon = semanticRole ? getFieldGroupDefinition(semanticRole).icon : null
  const SortIcon = sortDirection
    ? sortIconByDirection[sortDirection]
    : ArrowUpDown
  const bars = createColumnBars(profileField, semanticRole, rowCount)
  const roleLabel = semanticRole ? semanticRoleLabels[semanticRole] : null

  return (
    <th
      aria-sort={sortDirection ? ariaSortByDirection[sortDirection] : undefined}
      scope="col"
    >
      <div
        className="data-column-header stack"
        title={roleLabel ? `${field.name} · ${roleLabel}` : field.name}
      >
        <div className="data-column-title cluster">
          <button
            className={`data-column-sort spread ${sortDirection ? 'is-sorted' : ''}`}
            type="button"
            onClick={onSort}
          >
            <IconBadge label={field.name}>
              {Icon ? <Icon size={14} /> : null}
            </IconBadge>
            <SortIcon className="data-column-sort-icon" size={12} />
          </button>
          <DataTableFilterControl
            datasetId={datasetId}
            fieldName={field.name}
            filter={filter}
            profileField={profileField}
            semanticRole={semanticRole}
            onFilterChange={onFilterChange}
          />
        </div>
        <span className="data-column-type">
          {profileField?.physical_type ?? field.physical_type}
        </span>
        <div className="data-column-distribution">
          {bars.length > 0 ? (
            <MiniHistogram
              bars={bars}
              label={`Distribution of ${field.name}`}
            />
          ) : null}
        </div>
      </div>
    </th>
  )
}

export default DataTableColumnHeader
