import { TriangleAlert } from 'lucide-react'
import { use, useMemo, useState } from 'react'

import ChartColorScale from '@/charts/appearance/colorScale/ChartColorScale'
import { getPlotPadding } from '@/charts/appearance/getSidePlaceStyle'
import ChartLegend from '@/charts/appearance/legend/ChartLegend'
import PartTitle from '@/charts/appearance/PartTitle'
import { resolveChartAppearance } from '@/charts/appearance/resolveChartAppearance'
import ChartTooltip from '@/charts/appearance/tooltip/ChartTooltip'
import { getDefaultAxisTitle } from '@/charts/data/getChartTitle'
import { resolveChartData } from '@/charts/data/resolveChartData'
import { useChartResult } from '@/charts/data/useChartResult'
import { createChartBrush } from '@/charts/echarts/createBrushOption'
import { createEChartOption } from '@/charts/echarts/createEChartOption'
import { getPlotInsets } from '@/charts/echarts/createGridOption'
import {
  createSelectionFromBrush,
  createSelectionFromEvent,
} from '@/charts/echarts/createSelectionFromEvent'
import { usePrefersReducedMotion } from '@/charts/usePrefersReducedMotion'
import { isSameSelection } from '@/queries/selection/dataSelection'
import EmptyState from '@/shared/ui/display/EmptyState'
import { VisualContext } from '@/visuals/definition/VisualContext'
import EChart from './EChart'

import type { ECElementEvent } from 'echarts'
import type { ReactNode } from 'react'
import type { Orientation } from '@/shared/blocks/anchor'
import type { VisualContentProps } from '@/visuals/definition/visualDefinition'
import type { Chart } from './chartDefinition'
import type { EChartEmphasis } from './EChart'

import './ChartContent.css'

// ===== CONSTANTS =============================================================
/** Stable empty set, so a hidden legend hides no marks. */
const EMPTY_NAMES: ReadonlySet<string> = new Set()

/** Where a missing field comes from, below the title of the empty state. */
const EMPTY_STATE_DESCRIPTION = 'Drag it from the Data tab or pick it in Setup.'

// ===== COMPONENT =============================================================
/**
 * Content of a chart in four steps: resolve its data and appearance, load
 * its results, build the option, draw. Around the canvas stand the axis
 * titles in areas of their own and, outside them, legend and color scale.
 * A click on a mark or a drawn area becomes a data selection; the same
 * selection again or a click on free space clears it. Without its fields
 * the chart says what is missing; a failed query shows the error.
 * @param props The chart and the callback for a data selection.
 */
function ChartContent({
  visual: chart,
  onSelectData,
}: VisualContentProps<Chart>) {
  // ===== CONSTANTS ===========================================================
  const environment = use(VisualContext)
  if (!environment) {
    throw new Error('ChartContent needs a VisualContext around it.')
  }
  const { datasets, selection, style } = environment
  // Only the parts the chart reads: a moved or resized chart keeps its
  // data and appearance, so nothing is built anew.
  const { appearance: storedAppearance, data: storedData, id, type } = chart
  const dataset =
    datasets.find((candidate) => candidate.id === storedData.datasetId) ?? null
  const data = useMemo(
    () => resolveChartData({ data: storedData, type }, dataset?.fields ?? []),
    [dataset, storedData, type],
  )
  const appearance = useMemo(
    () => resolveChartAppearance({ appearance: storedAppearance }, data, style),
    [data, storedAppearance, style],
  )
  const result = useChartResult(dataset, data, selection)
  const animate = !usePrefersReducedMotion()
  const [hiddenLegendNames, setHiddenLegendNames] = useState(EMPTY_NAMES)
  const [emphasis, setEmphasis] = useState<EChartEmphasis | null>(null)
  const hiddenNames = appearance.legend.visible
    ? hiddenLegendNames
    : EMPTY_NAMES
  const render = useMemo(() => {
    return createEChartOption({
      animate,
      appearance,
      data,
      hiddenNames,
      result,
      selection,
      style,
      visualId: id,
    })
  }, [animate, appearance, data, hiddenNames, id, result, selection, style])
  const brush = useMemo(
    () => createChartBrush(data, selection, id),
    [data, id, selection],
  )
  const plotInsets = getPlotInsets(data.type.coordinates)
  const TypeIcon = data.type.icon

  // ===== HANDLERS ============================================================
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
   * Emphasizes the marks of the legend entry under the pointer: a series,
   * or a slice of a round chart.
   * @param name Name of the entry.
   * @param isActive Whether the pointer enters or leaves the entry.
   */
  function emphasizeLegendEntry(name: string, isActive: boolean): void {
    if (!isActive) {
      setEmphasis(null)
      return
    }
    setEmphasis(
      data.type.coordinates === 'radial' ? { name } : { seriesName: name },
    )
  }

  /**
   * Selects what a click hit; the same selection again clears it.
   * @param event Click event of ECharts.
   */
  function selectFromItem(event: ECElementEvent): void {
    const next = createSelectionFromEvent(event, data, id)
    if (next) {
      onSelectData(isSameSelection(selection, next) ? null : next)
    }
  }

  /**
   * Selects the drawn area; an area without both ranges clears.
   * @param event Brush end event of ECharts.
   */
  function selectFromBrush(event: unknown): void {
    onSelectData(createSelectionFromBrush(event, data, id))
  }

  /**
   * Content of the tooltip for the marks under the pointer.
   * @param params Marks as ECharts hands them over.
   * @returns The tooltip on its surface, or nothing to show.
   */
  function renderTooltip(params: unknown): ReactNode {
    const content = render.tooltip(params)
    return content ? (
      <ChartTooltip appearance={appearance.tooltip} content={content} />
    ) : null
  }

  /**
   * Title of an axis in its area, lined up with the plot; none on a round
   * chart or a hidden axis.
   * @param place The axis.
   * @returns The title in its area, or nothing.
   */
  function renderAxisTitle(place: 'x' | 'y'): ReactNode {
    const axis = place === 'x' ? appearance.xAxis : appearance.yAxis
    if (data.type.coordinates === 'radial' || !axis.visible) {
      return null
    }
    const orientation: Orientation = place === 'x' ? 'horizontal' : 'vertical'
    return (
      <div
        className={`chart-axis-title is-${place}`}
        style={getPlotPadding(orientation, plotInsets)}
      >
        <PartTitle
          orientation={orientation}
          text={axis.title.text ?? getDefaultAxisTitle(data, place)}
          title={axis.title}
        />
      </div>
    )
  }

  // ===== RENDER ==============================================================
  if (data.missing.length > 0) {
    const labels = data.missing.map(({ label }) => label)
    return (
      <div className="chart-content">
        <div className="chart-state">
          <EmptyState
            description={EMPTY_STATE_DESCRIPTION}
            icon={<TypeIcon />}
            iconVariant="illustration"
            size="sm"
            title={`Drop a field on ${labels.join(' and ')}`}
          />
        </div>
      </div>
    )
  }
  if (result.error) {
    return (
      <div className="chart-content">
        <div className="chart-state">
          <EmptyState
            description={result.error}
            icon={<TriangleAlert />}
            size="sm"
            title="Chart unavailable"
            tone="danger"
          />
        </div>
      </div>
    )
  }
  return (
    <div className="chart-content">
      {renderAxisTitle('y')}
      <EChart
        brush={brush}
        emphasis={emphasis}
        isLoading={result.isLoading}
        option={render.option}
        renderTooltip={renderTooltip}
        onBackgroundClick={() => onSelectData(null)}
        onBrushEnd={selectFromBrush}
        onItemClick={selectFromItem}
      />
      {renderAxisTitle('x')}
      <ChartLegend
        appearance={appearance.legend}
        entries={render.legend}
        hiddenNames={hiddenNames}
        inactiveColor={style.colors.inactive}
        plotInsets={plotInsets}
        onEmphasize={emphasizeLegendEntry}
        onToggle={toggleLegendEntry}
      />
      <ChartColorScale
        appearance={appearance.colorScale}
        data={data}
        plotInsets={plotInsets}
        result={result}
        scale={appearance.marks.color.scale}
      />
    </div>
  )
}

export default ChartContent
