import * as echarts from 'echarts'
import { useEffect, useEffectEvent, useRef } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'

import { syncBrush } from './echarts/createBrushOption'

import type {
  ECElementEvent,
  ECharts,
  EChartsOption,
  ElementEvent,
  TooltipComponentOption,
} from 'echarts'
import type { ReactNode } from 'react'
import type { Root } from 'react-dom/client'
import type { ChartBrush } from './echarts/createBrushOption'

import './EChart.css'

// ===== TYPES =================================================================
/**
 * Marks to emphasize, e.g. those of the legend entry under the pointer:
 * a series by its name, or a slice of a pie by the name of its category.
 */
export type EChartEmphasis = { name: string } | { seriesName: string }

/** Element the tooltip content renders into, with its React root. */
type TooltipRoot = { node: HTMLDivElement; root: Root }

type EChartProps = {
  brush: ChartBrush | null
  emphasis: EChartEmphasis | null
  isLoading: boolean
  option: EChartsOption
  renderTooltip: (params: unknown) => ReactNode
  onBackgroundClick: () => void
  onBrushEnd: (event: unknown) => void
  onItemClick: (event: ECElementEvent) => void
}

// ===== COMPONENT =============================================================
/**
 * Thin wrapper around ECharts: it draws an option, arms the brush,
 * emphasizes marks and reports raw events; what they mean decides the
 * chart around it. The tooltip renders as React into a root that lives
 * with the ECharts instance: the formatter renders synchronously with
 * `flushSync`, so ECharts measures the filled element. No effect calls the
 * formatter synchronously: after `setOption` ECharts refreshes a shown
 * tooltip in a timeout.
 * @param props Option, brush, emphasis, loading, tooltip content and the
 *   raw events.
 */
function EChart({
  brush,
  emphasis,
  isLoading,
  option,
  renderTooltip,
  onBackgroundClick,
  onBrushEnd,
  onItemClick,
}: EChartProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const chartRef = useRef<ECharts | null>(null)
  const tooltipRef = useRef<TooltipRoot | null>(null)

  // Effect events always see the latest props, so the listeners and the
  // formatter are set once per instance or option.
  const handleItemClick = useEffectEvent((event: ECElementEvent) => {
    onItemClick(event)
  })
  const handleBrushEnd = useEffectEvent((event: unknown) => {
    onBrushEnd(event)
  })
  const handleBackgroundClick = useEffectEvent((event: ElementEvent) => {
    if (!event.target) {
      onBackgroundClick()
    }
  })
  const renderTooltipContent = useEffectEvent((params: unknown) => {
    return renderTooltip(params)
  })

  // The instance and the tooltip root are created and disposed together;
  // the root unmounts after the commit, as React asks.
  useEffect(() => {
    const container = containerRef.current
    if (!container) {
      return
    }
    const instance = echarts.init(container)
    const node = document.createElement('div')
    const tooltip: TooltipRoot = { node, root: createRoot(node) }
    chartRef.current = instance
    tooltipRef.current = tooltip
    instance.on('click', (event) => handleItemClick(event))
    instance.on('brushEnd', (event) => handleBrushEnd(event))
    instance.getZr().on('click', (event) => handleBackgroundClick(event))
    const resizeObserver = new ResizeObserver(() => instance.resize())
    resizeObserver.observe(container)
    return () => {
      resizeObserver.disconnect()
      instance.dispose()
      chartRef.current = null
      tooltipRef.current = null
      queueMicrotask(() => tooltip.root.unmount())
    }
  }, [])

  // Draws every new option with the tooltip formatter; a full setOption
  // clears the brush, so it is armed again right after.
  useEffect(() => {
    const instance = chartRef.current
    if (!instance) {
      return
    }

    /**
     * Renders the tooltip content into its root, before ECharts measures.
     * @param params Marks under the pointer, as ECharts hands them over.
     * @returns The filled element, or nothing to show.
     */
    function formatTooltip(params: unknown): HTMLElement | string {
      const tooltip = tooltipRef.current
      const content = renderTooltipContent(params)
      if (!tooltip || !content) {
        return ''
      }
      flushSync(() => tooltip.root.render(content))
      return tooltip.node
    }

    const tooltip = option.tooltip as TooltipComponentOption | undefined
    instance.setOption(
      { ...option, tooltip: { ...tooltip, formatter: formatTooltip } },
      true,
    )
    syncBrush(instance, brush)
  }, [brush, option])

  // Emphasizes the marks while an entry is under the pointer.
  useEffect(() => {
    const instance = chartRef.current
    if (!instance || !emphasis) {
      return
    }
    instance.dispatchAction({ type: 'highlight', ...emphasis })
    return () => {
      if (!instance.isDisposed()) {
        instance.dispatchAction({ type: 'downplay', ...emphasis })
      }
    }
  }, [emphasis])

  useEffect(() => {
    const instance = chartRef.current
    if (!instance) {
      return
    }
    if (isLoading) {
      instance.showLoading('default', {
        maskColor: 'transparent',
        text: 'Loading chart...',
      })
    } else {
      instance.hideLoading()
    }
  }, [isLoading])

  return <div className="echart" ref={containerRef} />
}

export default EChart
