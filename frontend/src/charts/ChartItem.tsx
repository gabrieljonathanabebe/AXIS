import { getRectInFrame } from '@/objects/elementRect'
import { getTextStyleCss } from '@/shared/textStyle'
import { toTitleText } from '@/shared/title'
import EditableText from '@/shared/ui/EditableText'
import { getChartDefinition } from './chartDefinitions'
import EChartCanvas from './EChartCanvas'
import EncodingDropSlots from './EncodingDropSlots'
import { getDefaultChartTitle } from './getChartTitle'

import type { ResolvedStyle } from '@/dashboardStyle/types'
import type { DataField, Dataset } from '@/datasets/types'
import type { ShowFormatFocus, ShowFormatHint } from '@/objects/ObjectFrame'
import type { DataSelection } from '@/queries/selection/types'
import type { CanvasActions, DashboardAnimation } from '@/workspace/types'
import type { ChartFormatElement, ChartInstance } from './types'

type ChartItemProps = {
  actions: CanvasActions
  animation: DashboardAnimation
  chart: ChartInstance
  dataset: Dataset
  datasetId: string | null
  draggedField: DataField | null
  formattedElement: ChartFormatElement | null
  selection: DataSelection | null
  style: ResolvedStyle
  onFormatFocus: ShowFormatFocus
  onFormatHint: ShowFormatHint
}

/**
 * Shows a chart inside its object frame: ECharts canvas, HTML title and the
 * drop slots for fields.
 */
function ChartItem({
  actions,
  animation,
  chart,
  dataset,
  datasetId,
  draggedField,
  formattedElement,
  selection,
  style,
  onFormatFocus,
  onFormatHint,
}: ChartItemProps) {
  const definition = getChartDefinition(chart.type)
  const { title } = chart

  /** Remembers the chart title as format hint. */
  function showTitleHint(target: HTMLElement): void {
    const rect = getRectInFrame(target)
    if (rect) {
      onFormatHint({ element: 'title', rect })
    }
  }

  return (
    <>
      {draggedField ? (
        <EncodingDropSlots
          chartId={chart.id}
          definition={definition}
          encoding={chart.spec.data.encoding}
          field={draggedField}
        />
      ) : null}
      <div className="chart-body">
        <EChartCanvas
          actions={actions}
          animation={animation}
          chart={chart}
          dataset={dataset}
          datasetId={datasetId}
          formattedElement={formattedElement}
          onFormatFocus={onFormatFocus}
          onHoverElement={onFormatHint}
          selection={selection}
          style={style}
        />
      </div>
      {title.visible ? (
        <div
          className="chart-item-header"
          style={getTextStyleCss(title.textStyle)}
        >
          <EditableText
            className="chart-item-title"
            formatElement="title"
            label="Chart title"
            placeholder={getDefaultChartTitle(chart, dataset.fields)}
            value={title.text ?? ''}
            onCommit={(text) => {
              actions.updateObjectTitle(chart.id, { text: toTitleText(text) })
            }}
            onPointerEnter={(event) => showTitleHint(event.currentTarget)}
            onPointerLeave={() => onFormatHint(null)}
          />
        </div>
      ) : null}
    </>
  )
}

export default ChartItem
