import { getChartDefinition } from './chartDefinitions'
import EChartCanvas from './EChartCanvas'
import EncodingDropSlots from './EncodingDropSlots'

import type { ObjectContentProps } from '@/objects/object'
import type { ChartFormatElement, ChartInstance } from './types'

/**
 * Shows the content of a chart inside its object frame: the ECharts
 * canvas and, while a field is dragged, the drop slots for fields.
 */
function ChartContent({
  actions,
  dataset,
  datasetId,
  draggedField,
  formattedElement,
  object: chart,
  selection,
  style,
  onFormatFocus,
  onFormatHint,
}: ObjectContentProps<ChartInstance, ChartFormatElement>) {
  const definition = getChartDefinition(chart.type)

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
    </>
  )
}

export default ChartContent
