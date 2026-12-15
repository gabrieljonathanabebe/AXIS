import { FileSpreadsheet, LoaderCircle, TriangleAlert } from 'lucide-react'
import { useState } from 'react'

import Panel from '@/legacy/shared/ui/containers/Panel'
import SegmentedControl from '@/legacy/shared/ui/controls/SegmentedControl'
import DataTable from '@/legacy/table/DataTable'
import EmptyState from '@/shared/ui/display/EmptyState'
import DatasetProfileView from './DatasetProfileView'

import type { EmptyStateProps } from '@/shared/ui/display/EmptyState'
import type { OptionItem } from '@/shared/ui/primitives/optionItem'
import type {
  Dataset,
  DatasetProfile,
  DataView,
  SemanticRole,
  SemanticRoleOverrides,
} from './types'

// ===== TYPES =================================================================
type DataPanelProps = {
  dataset: Dataset
  datasetId: string | null
  datasetName: string
  error: string | null
  isLoading: boolean
  profile: DatasetProfile | null
  semanticRoleOverrides: SemanticRoleOverrides
  onSemanticRoleChange: (fieldName: string, role: SemanticRole) => void
}

// ===== CONSTANTS =============================================================
const dataViewOptions: OptionItem<DataView>[] = [
  { label: 'Profile', value: 'profile' },
  { label: 'Table', value: 'table' },
]

// ===== HELPERS ===============================================================
function getProfileStatus(
  isLoading: boolean,
  error: string | null,
): EmptyStateProps {
  if (isLoading) {
    return {
      description: 'Profiling the dataset…',
      icon: <LoaderCircle className="spin" />,
      title: 'Loading profile',
    }
  }
  return {
    description: error ?? 'No profile is available for this dataset.',
    icon: <TriangleAlert />,
    title: 'Profile unavailable',
    tone: error ? 'danger' : 'neutral',
  }
}

// ===== COMPONENT =============================================================
function DataPanel({
  dataset,
  datasetId,
  datasetName,
  error,
  isLoading,
  profile,
  semanticRoleOverrides,
  onSemanticRoleChange,
}: DataPanelProps) {
  const [dataView, setDataView] = useState<DataView>('profile')
  function renderDataView() {
    if (dataView === 'table') {
      return (
        <DataTable
          dataset={dataset}
          datasetId={datasetId}
          profile={profile}
          semanticRoleOverrides={semanticRoleOverrides}
        />
      )
    }
    if (!profile) {
      return <EmptyState {...getProfileStatus(isLoading, error)} />
    }
    return (
      <DatasetProfileView
        profile={profile}
        semanticRoleOverrides={semanticRoleOverrides}
        onSemanticRoleChange={onSemanticRoleChange}
      />
    )
  }

  return (
    <Panel
      className="data-panel"
      icon={<FileSpreadsheet size={18} />}
      isFilled
      title={datasetName}
      actions={
        <SegmentedControl
          className="data-panel-views"
          label="Data view"
          options={dataViewOptions}
          value={dataView}
          onValueChange={setDataView}
        />
      }
    >
      {renderDataView()}
    </Panel>
  )
}

export default DataPanel
