import { Blocks, Columns3, FolderOpen, Plus, Waypoints } from 'lucide-react'

import { DEMO_DATASET_ID } from '@/legacy/datasets/datasetsApi'
import DatasetTile from '@/legacy/datasets/DatasetTile'
import FieldList from '@/legacy/datasets/FieldList'
import ObjectPicker from '@/legacy/objects/ObjectPicker'
import {
  getObjectDefinition,
  objectGroups,
} from '@/legacy/objects/objectRegistry'
import { capitalize } from '@/legacy/shared/format/capitalize'
import Panel from '@/legacy/shared/ui/containers/Panel'
import Group from '@/legacy/shared/ui/groups/Group'
import Button from '@/shared/ui/primitives/Button'

import type { ResolvedStyle } from '@/legacy/dashboardStyle/types'
import type { DatasetSummary } from '@/legacy/datasets/datasetsApi'
import type {
  Dataset,
  DatasetProfile,
  SemanticRoleOverrides,
} from '@/legacy/datasets/types'
import type { ObjectDispatch } from '@/legacy/objects/object'
import type {
  ObjectContentAction,
  ObjectInstance,
  ObjectTemplate,
} from '@/legacy/objects/objectRegistry'

type BuildPanelProps = {
  activeDatasetSummary: DatasetSummary | null
  dataset: Dataset
  datasetName: string
  dispatch: ObjectDispatch<ObjectContentAction>
  isCollapsed: boolean
  datasetError: string | null
  isLoading: boolean
  /** Selected object, whose kind may add its data groups. */
  object: ObjectInstance | null
  onAddObject: (template: ObjectTemplate) => void
  onToggleCollapse: () => void
  onUploadFile: (file: File) => Promise<void>
  profile: DatasetProfile | null
  semanticRoleOverrides: SemanticRoleOverrides
  style: ResolvedStyle
}

/**
 * Build panel: object picker, dataset and fields, and below them the data
 * groups of the selected object from the blueprint of its kind, e.g.
 * "Chart data"; a card has none.
 */
function BuildPanel({
  activeDatasetSummary,
  dataset,
  datasetError,
  datasetName,
  dispatch,
  isCollapsed,
  isLoading,
  object,
  onAddObject,
  onToggleCollapse,
  onUploadFile,
  profile,
  semanticRoleOverrides,
  style,
}: BuildPanelProps) {
  const definition = object ? getObjectDefinition(object.kind) : null

  return (
    <Panel
      as="aside"
      icon={<Blocks size={18} />}
      title="Build"
      className="build-panel"
      isCollapsed={isCollapsed}
      isEmbedded
      isScrollable
      onToggleCollapse={onToggleCollapse}
    >
      <div className="build-panel-content">
        {objectGroups.map(({ group, icon: Icon, title }) => (
          <Group
            collapsible
            key={group}
            title={title}
            icon={<Icon size={14} />}
          >
            <ObjectPicker
              group={group}
              showMore={group === 'charts'}
              onAddObject={onAddObject}
            />
          </Group>
        ))}

        <Group collapsible title="Dataset" icon={<FolderOpen size={14} />}>
          <div className="stack">
            <DatasetTile
              fieldCount={dataset.fields.length}
              isDemo={
                !activeDatasetSummary ||
                activeDatasetSummary.id === DEMO_DATASET_ID
              }
              isLoading={isLoading}
              name={datasetName}
              rowCount={activeDatasetSummary?.row_count ?? 0}
              onUploadFile={onUploadFile}
            />
            {datasetError ? (
              <span className="panel-error">{datasetError}</span>
            ) : null}
          </div>
        </Group>

        <Group collapsible title="Fields" icon={<Columns3 size={14} />}>
          <div className="stack">
            <FieldList
              fields={dataset.fields}
              profileFields={profile?.fields ?? []}
              semanticRoleOverrides={semanticRoleOverrides}
            />
            <Button
              className="calculated-field-button full-width"
              title="Calculated fields coming soon"
              disabled
            >
              <Plus size={14} />
              Calculated field
            </Button>
          </div>
        </Group>
        {object && definition?.renderData ? (
          <Group
            collapsible
            title={`${capitalize(definition.label)} data`}
            icon={<Waypoints size={14} />}
          >
            <div className="stack">
              {definition.renderData({
                actions: definition.createActions(object.id, dispatch, style),
                fields: dataset.fields,
                object,
                style,
              })}
            </div>
          </Group>
        ) : null}
      </div>
    </Panel>
  )
}

export default BuildPanel
