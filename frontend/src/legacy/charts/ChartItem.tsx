import EChartCanvas from './EChartCanvas'

import type { ObjectContentProps } from '@/legacy/objects/object'
import type { ChartFormatElement, ChartInstance } from './types'

/** Shows the content of a chart inside its object frame: the ECharts canvas. */
function ChartContent({
  actions,
  dataset,
  datasetId,
  formattedElement,
  object: chart,
  selection,
  style,
  onFormatFocus,
  onFormatHint,
}: ObjectContentProps<ChartInstance, ChartFormatElement>) {
  return (
    <div className="chart-body">
      <EChartCanvas
        actions={actions}
        chart={chart}
        dataset={dataset}
        datasetId={datasetId}
        formattedElement={formattedElement}
        onFormatFocus={onFormatFocus}
        onFormatHint={onFormatHint}
        selection={selection}
        style={style}
      />
    </div>
  )
}

export default ChartContent
