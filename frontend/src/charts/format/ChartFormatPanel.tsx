import { Fragment } from 'react'

import {
  getDefaultAxisTitle,
  getDefaultChartTitle,
  getDefaultColorScaleTitle,
} from '@/charts/getChartTitle'
import { getDateAxis } from '@/charts/getEffectiveTimeGrain'
import { getFormatElements } from '@/charts/getFormatElements'
import ContainerElement from '@/objects/ContainerElement'
import { getObjectDefinition } from '@/objects/objectDefinitions'
import TitleElement from '@/objects/TitleElement'
import FormatPanel from '@/shared/ui/containers/FormatPanel'
import { getVisibility } from '@/shared/ui/groups/getVisibility'
import AxisElement from './AxisElement'
import ColorScaleElement from './ColorScaleElement'
import LegendElement from './LegendElement'
import { getMarkGroups, MARK_GROUP_ORDER } from './markGroups'

import type { ReactNode } from 'react'
import type { ChartFormatElement, ChartFormatProps } from '@/charts/types'
import type { FormatVisibility } from '@/shared/ui/groups/Group'

// ===== TYPES =================================================================
type ChartFormatPanelProps = ChartFormatProps & {
  element: ChartFormatElement
  isCollapsed: boolean
  revealedGroup?: string | null
  onElementChange: (element: ChartFormatElement) => void
  onToggleCollapse: () => void
}

// ===== CONSTANTS =============================================================
const elementTitles: Record<ChartFormatElement, string> = {
  colorScale: 'Color Scale',
  colorScaleLabels: 'Color Scale Labels',
  colorScaleTitle: 'Color Scale Title',
  container: 'Chart',
  labels: 'Data Labels',
  legend: 'Legend',
  marks: 'Marks',
  title: 'Title',
  tooltip: 'Tooltip',
  xAxis: 'X Axis',
  xAxisLabels: 'X Axis Labels',
  yAxis: 'Y Axis',
  yAxisLabels: 'Y Axis Labels',
}

// ===== HELPERS ===============================================================
/**
 * Lists the format groups of one chart element, one below the other. Small
 * elements are groups of their parent, e.g. the data labels within the
 * marks.
 * @param element Element shown in the panel.
 * @param formatProps Actions, chart and fields of the chart.
 * @returns The groups of the element, each wired to its chart action.
 */
function getFormatGroups(
  element: ChartFormatElement,
  { actions, chart, fields, style }: ChartFormatProps,
): ReactNode {
  const { appearance, interaction } = chart.spec
  switch (element) {
    case 'colorScale':
      return (
        <ColorScaleElement
          defaultTitle={getDefaultColorScaleTitle(chart)}
          value={appearance.colorScale.continuous}
          onChange={(continuous) =>
            actions.setAppearance('colorScale', {
              ...appearance.colorScale,
              continuous,
            })
          }
        />
      )
    case 'container':
      return (
        <ContainerElement
          layout={chart.layout}
          minSize={getObjectDefinition(chart.kind).minSize}
          value={chart.container}
          onChange={actions.setContainer}
          onLayoutChange={actions.setLayout}
        />
      )
    case 'legend':
      return (
        <LegendElement
          interaction={{
            value: interaction.legend,
            onChange: (value) => actions.setInteraction('legend', value),
          }}
          value={appearance.legend}
          onChange={(value) => actions.setAppearance('legend', value)}
        />
      )
    case 'marks': {
      const markGroups = getMarkGroups({ actions, chart, fields, style })
      return MARK_GROUP_ORDER.map((key) => (
        <Fragment key={key}>{markGroups[key]}</Fragment>
      ))
    }
    case 'title':
      return (
        <TitleElement
          defaultTitle={getDefaultChartTitle(chart, fields)}
          value={appearance.title}
          onChange={(value) => actions.setAppearance('title', value)}
        />
      )
    case 'xAxis':
    case 'yAxis': {
      const axis = element === 'xAxis' ? 'x' : 'y'
      return (
        <AxisElement
          axis={axis}
          dateAxis={
            axis === 'x' ? getDateAxis(chart.spec.data, fields) : undefined
          }
          defaultTitle={getDefaultAxisTitle(chart, fields, axis)}
          label={elementTitles[element]}
          value={appearance[element]}
          zoom={
            axis === 'x'
              ? {
                  value: interaction.zoom,
                  onChange: (value) => actions.setInteraction('zoom', value),
                }
              : undefined
          }
          onChange={(value) => actions.setAppearance(element, value)}
        />
      )
    }
  }
}

/**
 * Eye that shows or hides a whole chart element; it sits in the popover
 * header.
 * @param element Element selected in the popover.
 * @param formatProps Actions and chart of the chart.
 * @returns The visibility, or none for elements that always show.
 */
function getElementVisibility(
  element: ChartFormatElement,
  { actions, chart }: ChartFormatProps,
): FormatVisibility | undefined {
  const { colorScale } = chart.spec.appearance
  switch (element) {
    case 'colorScale':
      return getVisibility({
        value: colorScale.continuous,
        onChange: (continuous) =>
          actions.setAppearance('colorScale', { ...colorScale, continuous }),
      })
    case 'legend':
    case 'title':
    case 'xAxis':
    case 'yAxis':
      return getVisibility({
        value: chart.spec.appearance[element],
        onChange: (value) => actions.setAppearance(element, value),
      })
    default:
      return undefined
  }
}

// ===== FUNCTION ==============================================================
/**
 * Shows the format groups of one chart element in the format panel.
 * The element select switches between the elements of the same chart.
 */
function ChartFormatPanel({
  element,
  isCollapsed,
  revealedGroup,
  onElementChange,
  onToggleCollapse,
  ...formatProps
}: ChartFormatPanelProps) {
  const { chart, fields } = formatProps
  const elementOptions = getFormatElements(chart, fields).map((element) => ({
    label: elementTitles[element],
    value: element,
  }))
  return (
    <FormatPanel
      elementSelect={{
        element,
        options: elementOptions,
        onChange: onElementChange,
      }}
      isCollapsed={isCollapsed}
      label="Chart format"
      revealedGroup={revealedGroup}
      visibility={getElementVisibility(element, formatProps)}
      onToggleCollapse={onToggleCollapse}
    >
      {getFormatGroups(element, formatProps)}
    </FormatPanel>
  )
}

export default ChartFormatPanel
