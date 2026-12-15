import * as echarts from 'echarts'
import { TriangleAlert } from 'lucide-react'
import { useEffect, useEffectEvent, useMemo, useRef, useState } from 'react'

import { getRectInFrame } from '@/legacy/objects/elementRect'
import { isSameSelection } from '@/legacy/queries/selection/dataSelection'
import { useIsFormatKeyHeld } from '@/legacy/shared/useIsFormatKeyHeld'
import EmptyState from '@/shared/ui/display/EmptyState'
import ChartColorScale from './ChartColorScale'
import {
  getChartDefinition,
  getMissingEncodings,
  isRadialChartType,
} from './chartDefinitions'
import ChartLegend from './ChartLegend'
import {
  createChartQuery,
  createHighlightQuery,
  createPointsQuery,
} from './createChartQuery'
import { syncBrush } from './echarts/createBrushOption'
import { createEChartOption } from './echarts/createEChartOption'
import { createFormatHintFromEvent } from './echarts/createFormatHintFromEvent'
import { getPlotInsets } from './echarts/createGridOption'
import {
  createSelectionFromBrush,
  createSelectionFromEvent,
} from './echarts/createSelectionFromEvent'
import { measureFocusRects } from './echarts/measureFocusRects'
import { getDefaultColorScaleTitle } from './getChartTitle'
import { getColorScaleRange } from './getColorScaleRange'
import { isCategoryX } from './getEffectiveCategoryOrder'
import { useChartQuery } from './useChartQuery'
import { useDocumentTheme } from './useDocumentTheme'
import { usePointsQuery } from './usePointsQuery'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

import type { ECElementEvent, ECharts, ElementEvent } from 'echarts'
import type { ResolvedStyle } from '@/legacy/dashboardStyle/types'
import type { DataRow, Dataset } from '@/legacy/datasets/types'
import type {
  ElementRect,
  ShowFormatFocus,
  ShowFormatHint,
} from '@/legacy/objects/object'
import type { DataSelection } from '@/legacy/queries/selection/types'
import type { CanvasActions } from '@/legacy/workspace/types'
import type { ChartFormatElement, ChartInstance } from './types'

// Stable empty list, so non-scatter charts do not re-render the option.
const EMPTY_POINTS: DataRow[] = []

// Stable empty set, so a hidden legend hides no marks.
const EMPTY_NAMES: ReadonlySet<string> = new Set()

type EChartCanvasProps = {
  actions: CanvasActions
  chart: ChartInstance
  dataset: Dataset
  datasetId: string | null
  formattedElement: ChartFormatElement | null
  onFormatFocus: ShowFormatFocus<ChartFormatElement>
  onFormatHint: ShowFormatHint<ChartFormatElement>
  selection: DataSelection | null
  style: ResolvedStyle
}

/**
 * Moves a rect from canvas into frame coordinates, wherever the canvas
 * sits in the chart, e.g. next to a legend.
 * @param rect Bounds inside the canvas.
 * @param container Element that holds the canvas.
 * @returns Bounds inside the frame of the object.
 */
function offsetRect(rect: ElementRect, container: HTMLElement): ElementRect {
  const origin = getRectInFrame(container)
  return {
    ...rect,
    x: rect.x + (origin?.x ?? 0),
    y: rect.y + (origin?.y ?? 0),
  }
}

function EChartCanvas({
  actions,
  chart,
  dataset,
  datasetId,
  formattedElement,
  onFormatFocus,
  onFormatHint,
  selection,
  style,
}: EChartCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const chartRef = useRef<ECharts | null>(null)
  const documentTheme = useDocumentTheme()
  const prefersReducedMotion = usePrefersReducedMotion()
  const [hiddenLegendNames, setHiddenLegendNames] =
    useState<ReadonlySet<string>>(EMPTY_NAMES)
  const isFormatKeyHeld = useIsFormatKeyHeld()
  const isTooltipEnabled = chart.spec.interaction.tooltip.enabled
  const query = createChartQuery(chart, dataset.fields)
  const { result, isLoading, error } = useChartQuery(datasetId, query)
  const highlightQuery = createHighlightQuery(
    query,
    selection,
    result,
    isCategoryX(chart.spec.data, dataset.fields),
  )
  const { result: highlightResult } = useChartQuery(datasetId, highlightQuery)
  const pointsQuery = usePointsQuery(
    datasetId,
    createPointsQuery(chart, dataset.fields, selection),
  )
  const points = pointsQuery.result?.rows ?? EMPTY_POINTS
  const isChartLoading =
    isLoading || (pointsQuery.isLoading && !pointsQuery.result)
  const chartError = error ?? pointsQuery.error
  const missingLabels = getMissingEncodings(
    chart.type,
    chart.spec.data.encoding,
  ).map((definition) => definition.label)

  const isEmpty = missingLabels.length > 0
  const ChartIcon = getChartDefinition(chart.type).icon
  const { legend } = chart.spec.appearance
  const { colorScale, dataColor } = chart.spec.appearance
  const colorScaleTitle =
    colorScale.title.text ?? getDefaultColorScaleTitle(chart)
  const colorRange = getColorScaleRange({
    chartType: chart.type,
    dataset,
    points,
    queryResult: result,
    spec: chart.spec,
  })
  const showsParts = !isEmpty && !chartError
  const showsColorScale = colorScale.visible && showsParts
  const hiddenNames = legend.visible ? hiddenLegendNames : EMPTY_NAMES
  const plotInsets = getPlotInsets(chart.type)
  const render = useMemo(() => {
    return createEChartOption({
      animate: !prefersReducedMotion,
      chartId: chart.id,
      chartType: chart.type,
      dataset,
      hiddenLegendNames: hiddenNames,
      highlightResult,
      points,
      queryResult: result,
      selection,
      spec: chart.spec,
      theme: { style },
    })
  }, [
    chart,
    dataset,
    hiddenNames,
    highlightResult,
    points,
    prefersReducedMotion,
    result,
    selection,
    style,
  ])
  const showsLegend = legend.visible && render.legend.length > 0 && showsParts

  /**
   * Hides or shows the marks of a legend entry.
   * @param name Name of the entry.
   */
  function toggleLegendEntry(name: string): void {
    setHiddenLegendNames((current) => {
      const next = new Set(current)
      if (next.has(name)) {
        next.delete(name)
      } else {
        next.add(name)
      }
      return next
    })
  }

  /**
   * Emphasizes the marks of the legend entry under the pointer, as the
   * ECharts legend did: a series, or a segment of a pie.
   * @param name Name of the entry.
   * @param isActive Whether the pointer enters or leaves the entry.
   */
  function emphasizeLegendEntry(name: string, isActive: boolean): void {
    chartRef.current?.dispatchAction({
      type: isActive ? 'highlight' : 'downplay',
      ...(isRadialChartType(chart.type) ? { name } : { seriesName: name }),
    })
  }

  // Effect events always see the latest props, so ECharts listeners are
  // registered once when the chart is created.
  const handleClick = useEffectEvent((event: ECElementEvent) => {
    const nextSelection = createSelectionFromEvent(chart, event, dataset.fields)
    if (!nextSelection) {
      return
    }
    if (isSameSelection(selection, nextSelection)) {
      actions.clearSelection()
      return
    }
    actions.selectData(nextSelection)
  })

  const handleBrushEnd = useEffectEvent((event: unknown) => {
    const nextSelection = createSelectionFromBrush(chart, event)
    if (nextSelection) {
      actions.selectData(nextSelection)
      return
    }
    actions.clearSelection()
  })

  /** Reports a hovered axis title, axis labels or mark to the chart item. */
  const handleMouseOver = useEffectEvent((event: ECElementEvent) => {
    const formatHint = createFormatHintFromEvent(event)
    const container = containerRef.current
    if (formatHint && container) {
      onFormatHint({
        element: formatHint.element,
        rect: offsetRect(formatHint.rect, container),
      })
    }
  })

  /** Clears the hint of an element the pointer leaves, e.g. a bar. */
  const handleMouseOut = useEffectEvent(() => {
    onFormatHint(null)
  })

  const handleBackgroundClick = useEffectEvent((event: ElementEvent) => {
    if (!event.target) {
      actions.clearSelection()
    }
  })

  /**
   * Reports the bounds of the element in focus that ECharts draws, e.g. the
   * bars, to the frame; other elements like the title report themselves.
   */
  const reportFormatFocus = useEffectEvent(() => {
    const instance = chartRef.current
    const container = containerRef.current
    if (!instance || !container || !formattedElement) {
      return
    }
    const rects = measureFocusRects(instance, formattedElement)
    if (rects) {
      onFormatFocus({
        element: formattedElement,
        rects: rects.map((rect) => offsetRect(rect, container)),
      })
    }
  })

  useEffect(() => {
    const container = containerRef.current
    if (!container) {
      return
    }
    const instance = echarts.init(container)
    const zr = instance.getZr()
    chartRef.current = instance
    instance.on('click', (event) => handleClick(event))
    instance.on('brushEnd', (event) => handleBrushEnd(event))
    instance.on('mousemove', (event) => {
      if (event.targetType === 'axisName') {
        zr.setCursorStyle('default')
      }
    })
    instance.on('mouseout', () => handleMouseOut())
    instance.on('mouseover', (event) => handleMouseOver(event))
    instance.on('finished', () => reportFormatFocus())
    zr.on('click', (event) => handleBackgroundClick(event))
    const resizeObserver = new ResizeObserver(() => instance.resize())
    resizeObserver.observe(container)
    return () => {
      resizeObserver.disconnect()
      instance.dispose()
      chartRef.current = null
    }
  }, [])

  // Draws every new option; the theme redraws too.
  useEffect(() => {
    const instance = chartRef.current
    if (!instance) {
      return
    }
    instance.setOption(render.option, true)
    syncBrush(instance, chart, selection)
  }, [chart, documentTheme, render, selection])

  // Measures when another element comes into focus; later changes report on
  // `finished`, once ECharts has animated to the new state.
  useEffect(() => {
    reportFormatFocus()
  }, [formattedElement])

  // While the format key is held, a click formats, so the data tooltip
  // makes room for the format label at the pointer.
  useEffect(() => {
    const instance = chartRef.current
    if (!instance) {
      return
    }
    if (isFormatKeyHeld) {
      instance.dispatchAction({ type: 'hideTip' })
    }
    instance.setOption({
      tooltip: { show: isTooltipEnabled && !isFormatKeyHeld },
    })
  }, [isFormatKeyHeld, isTooltipEnabled])

  useEffect(() => {
    if (isChartLoading) {
      chartRef.current?.showLoading('default', {
        text: 'Loading chart...',
        maskColor: 'rgba(255, 255, 255, 0)',
      })
    } else {
      chartRef.current?.hideLoading()
    }
  }, [isChartLoading])

  return (
    <>
      <div
        className={`echart-canvas ${isEmpty || chartError ? 'is-empty' : ''}`}
        ref={containerRef}
      />
      {showsColorScale && colorRange ? (
        <ChartColorScale
          plotInsets={plotInsets}
          range={colorRange}
          scale={colorScale}
          stops={dataColor.scale.stops}
          title={colorScaleTitle}
          onFormatHint={onFormatHint}
        />
      ) : null}
      {showsLegend ? (
        <ChartLegend
          chart={chart}
          entries={render.legend}
          hiddenNames={hiddenNames}
          plotInsets={plotInsets}
          onEmphasize={emphasizeLegendEntry}
          onFormatHint={onFormatHint}
          onToggle={toggleLegendEntry}
        />
      ) : null}
      {isEmpty && (
        <div className="chart-state">
          <EmptyState
            description="Drag it from the Build panel or pick it under Chart data."
            icon={<ChartIcon />}
            iconVariant="illustration"
            size="sm"
            title={`Drop a field on ${missingLabels.join(' and ')}`}
          />
        </div>
      )}
      {chartError && (
        <div className="chart-state">
          <EmptyState
            description={chartError}
            icon={<TriangleAlert />}
            size="sm"
            title="Chart unavailable"
            tone="danger"
          />
        </div>
      )}
    </>
  )
}

export default EChartCanvas
