import { LayoutDashboard } from 'lucide-react'

import AskCevynBar from '@/ai/AskCevynBar'
import CommandButton from '@/app/CommandButton'
import { getFillsCss } from '@/shared/fill'
import Panel from '@/shared/ui/containers/Panel'
import EmptyState from '@/shared/ui/display/EmptyState'
import EditableText from '@/shared/ui/EditableText'
import ObjectGrid from './ChartGrid'

import type { CSSProperties } from 'react'
import type { AskCevynState } from '@/ai/useAskCevyn'
import type { WorkspaceCommands } from '@/app/types'
import type { ResolvedStyle } from '@/dashboardStyle/types'
import type { DataField, Dataset } from '@/datasets/types'
import type { ObjectDispatch } from '@/objects/object'
import type {
  FormatTarget,
  ObjectContentAction,
  ObjectInstance,
} from '@/objects/objectRegistry'
import type { DataSelection } from '@/queries/selection/types'
import type { CanvasActions, DashboardSpec } from './types'

type CanvasPanelProps = {
  actions: CanvasActions
  askCevynState: AskCevynState
  commands: WorkspaceCommands
  dashboard: DashboardSpec
  dataset: Dataset
  datasetId: string | null
  dispatch: ObjectDispatch<ObjectContentAction>
  draggedField: DataField | null
  formatTarget: FormatTarget | null
  objects: ObjectInstance[]
  recoverFocus?: boolean
  selectedObjectId: string | null
  selection: DataSelection | null
  style: ResolvedStyle
  onAskCevyn: (prompt: string) => void
  onFormatElement: (target: FormatTarget) => void
  onRenameDashboard: (name: string) => void
}

type DashboardPageStyle = CSSProperties & {
  '--canvas-background': string
  '--canvas-text': string
  '--canvas-text-muted': string
}

/**
 * Canvas of the Visualize workspace: a neutral area with the toolbar and
 * Ask Cevyn around the page of the dashboard. The page carries the style
 * (fills and text colors), the name and the objects; it stays in place
 * and its content scrolls.
 */
function CanvasPanel({
  actions,
  askCevynState,
  commands,
  dashboard,
  dataset,
  datasetId,
  dispatch,
  draggedField,
  formatTarget,
  objects,
  selectedObjectId,
  selection,
  style,
  onAskCevyn,
  onFormatElement,
  onRenameDashboard,
}: CanvasPanelProps) {
  const { background } = dashboard.canvas
  const pageStyle: DashboardPageStyle = {
    '--canvas-background': getFillsCss(background),
    '--canvas-text': style.colors.text,
    '--canvas-text-muted': style.colors.textMuted,
  }
  return (
    <Panel
      actions={
        <>
          <CommandButton
            command={commands['history.undo']}
            size="sm"
            variant="ghost"
          />
          <CommandButton
            command={commands['history.redo']}
            size="sm"
            variant="ghost"
          />
          <CommandButton
            command={commands['layout.toggleFormatPanel']}
            size="sm"
            variant="ghost"
          />
        </>
      }
      className="canvas-panel"
      isEmbedded
      isFilled
    >
      <div className="dashboard-page" style={pageStyle}>
        <h2 className="dashboard-title">
          <EditableText
            className="dashboard-title-text"
            label="Dashboard name"
            placeholder="Untitled dashboard"
            value={dashboard.name}
            onCommit={onRenameDashboard}
          />
        </h2>
        <ObjectGrid
          actions={actions}
          commands={commands}
          dataset={dataset}
          datasetId={datasetId}
          dispatch={dispatch}
          gap={dashboard.layout.gap}
          draggedField={draggedField}
          formatTarget={formatTarget}
          objects={objects}
          selectedObjectId={selectedObjectId}
          selection={selection}
          style={style}
          onFormatElement={onFormatElement}
        >
          {objects.length === 0 ? (
            <EmptyState
              title="Drop chart type here"
              description="Choose a visual from the Build panel to start."
              icon={<LayoutDashboard />}
              iconVariant="illustration"
              recoverFocus
            />
          ) : null}
        </ObjectGrid>
      </div>
      <AskCevynBar state={askCevynState} onAsk={onAskCevyn} />
    </Panel>
  )
}

export default CanvasPanel
