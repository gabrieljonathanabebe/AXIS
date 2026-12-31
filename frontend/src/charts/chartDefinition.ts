import { ChartColumn } from 'lucide-react'

import {
  AGGREGATION_CONTROL_FORM,
  MEASURE_AGGREGATION_CONTROL_FORM,
} from '@/queries/aggregations'
import { createMarkEffect } from '@/shared/blocks/markEffect'
import { DEFAULT_NUMBER_FORMAT } from '@/shared/blocks/numberFormat'
import { createSolidPaint } from '@/shared/blocks/paint'
import { TIME_GRAIN_CONTROL_FORM } from '@/shared/blocks/timeGrain'
import { DEFAULT_TITLE } from '@/shared/blocks/title'
import { createAxisSectionForm } from './appearance/axes/axis'
import { COLOR_SCALE_SECTION_FORM } from './appearance/colorScale/colorScale'
import { LEGEND_SECTION_FORM } from './appearance/legend/legend'
import { MARKS_SECTION_FORM } from './appearance/marks/marks'
import { resolveChartAppearance } from './appearance/resolveChartAppearance'
import { TOOLTIP_SECTION_FORM } from './appearance/tooltip/tooltip'
import ChartContent from './ChartContent'
import { chartTypeDefinitions } from './chartTypeDefinitions'
import { getChartFieldSlots, setChartField } from './data/chartFieldSlots'
import { getDefaultChartTitle } from './data/getChartTitle'
import { ORDER_GROUP_FORM } from './data/order'
import { resolveChartData } from './data/resolveChartData'

import type { Aggregation } from '@/queries/aggregations'
import type { TimeGrain } from '@/shared/api/schema'
import type { Stroke } from '@/shared/blocks/stroke'
import type { TextStyle } from '@/shared/blocks/textStyle'
import type { Title } from '@/shared/blocks/title'
import type {
  FormContext,
  VisualBase,
  VisualDefinition,
} from '@/visuals/definition/visualDefinition'
import type { AxisAppearance } from './appearance/axes/axis'
import type { AxisLabels } from './appearance/axes/axisLabels'
import type { ColorScaleAppearance } from './appearance/colorScale/colorScale'
import type { LegendAppearance } from './appearance/legend/legend'
import type { MarksAppearance } from './appearance/marks/marks'
import type { TooltipAppearance } from './appearance/tooltip/tooltip'
import type {
  ChartEncoding,
  ChartType,
  ChartTypeDefinition,
} from './chartTypeDefinitions'
import type { ChartLimit, ChartSort } from './data/order'
import type { ResolvedChartData } from './data/resolveChartData'

// ===== DATA ==================================================================
/**
 * What a chart reads and how it sums it up; the query is derived from it.
 * Stored as set: what applies now says `resolveChartData` (M1).
 */
export type ChartData = {
  datasetId: string | null
  encoding: ChartEncoding
  aggregation: Aggregation
  colorAggregation: Aggregation
  timeGrain: TimeGrain | null
  sort: ChartSort
  limit: ChartLimit | null
}

/** Data of a new chart: no dataset, no fields, sorted by value. */
export const DEFAULT_CHART_DATA: ChartData = {
  datasetId: null,
  encoding: {},
  aggregation: 'sum',
  colorAggregation: 'mean',
  timeGrain: null,
  sort: { by: 'value', direction: 'desc' },
  limit: null,
}

// ===== APPEARANCE ============================================================
/**
 * How a chart looks, one part per section of the Format tab, in their
 * order. What is null comes from the type or the style when it is read
 * (`resolveChartAppearance`).
 */
export type ChartAppearance = {
  marks: MarksAppearance
  xAxis: AxisAppearance
  yAxis: AxisAppearance
  legend: LegendAppearance
  colorScale: ColorScaleAppearance
  tooltip: TooltipAppearance
}

/** Text drawn in a chart, e.g. axis labels; the style gives its color. */
const CHART_TEXT_STYLE: TextStyle = {
  color: { hex: null, opacity: 1 },
  fontFace: 'medium',
  fontSize: 12,
}

/** A solid line, 1 px, in the color of its place. */
const AXIS_LINE: Stroke = {
  lineStyle: 'solid',
  paint: createSolidPaint({ hex: null, opacity: 1 }),
  visible: true,
  width: 1,
}

/** The same line, hidden; showing it takes the color of its place. */
const HIDDEN_LINE: Stroke = { ...AXIS_LINE, visible: false }

/** Title of an axis or the color scale; null is the name of its field. */
const AXIS_TITLE: Title = {
  ...DEFAULT_TITLE,
  alignment: 'center',
  textStyle: CHART_TEXT_STYLE,
}

/** Labels of an axis or the color scale in the formats of their field. */
const AXIS_LABELS: AxisLabels = {
  dateFormat: null,
  numberFormat: DEFAULT_NUMBER_FORMAT,
  rotation: 0,
  textStyle: CHART_TEXT_STYLE,
  tickCount: null,
  visible: true,
}

/** An axis of a new chart; X and Y start the same. */
const DEFAULT_AXIS: AxisAppearance = {
  gridLines: {
    ...AXIS_LINE,
    paint: createSolidPaint({ hex: null, opacity: 0.1 }),
  },
  labels: AXIS_LABELS,
  line: AXIS_LINE,
  range: { max: null, min: null },
  title: AXIS_TITLE,
  visible: true,
}

/**
 * Look of a new chart, the same for every type. Colors of marks are the
 * data colors, all other colors and the surfaces come from the style.
 */
export const DEFAULT_CHART_APPEARANCE: ChartAppearance = {
  marks: {
    area: {
      paint: createSolidPaint({ hex: null, opacity: 0.25 }),
      visible: false,
    },
    barShape: { borderRadius: 4, width: 24 },
    border: HIDDEN_LINE,
    color: {
      palette: null,
      scale: {
        max: null,
        min: null,
        stops: [
          { color: { hex: '#FE0314', opacity: 1 }, position: 0 },
          { color: { hex: '#00FA2E', opacity: 1 }, position: 1 },
        ],
      },
      single: { hex: null, opacity: 1 },
    },
    effect: { ...createMarkEffect('shadow'), visible: false },
    fill: { paint: createSolidPaint({ hex: null, opacity: 1 }), visible: true },
    labels: {
      numberFormat: DEFAULT_NUMBER_FORMAT,
      placement: null,
      textStyle: CHART_TEXT_STYLE,
      visible: false,
    },
    line: { ...AXIS_LINE, width: 3 },
    lineShape: { curve: 'straight', points: null },
    pointShape: { size: 10, sizeRange: { max: 28, min: 6 }, symbol: 'circle' },
    sliceShape: { innerRadius: 42 },
  },
  xAxis: DEFAULT_AXIS,
  yAxis: DEFAULT_AXIS,
  legend: {
    anchor: null,
    border: null,
    items: { size: 14, symbol: null },
    material: null,
    shadows: null,
    shape: { borderRadius: 8 },
    spacing: { gap: 8, padding: 8 },
    textStyle: CHART_TEXT_STYLE,
    visible: true,
  },
  colorScale: {
    anchor: null,
    border: HIDDEN_LINE,
    labels: {
      ...AXIS_LABELS,
      numberFormat: { ...DEFAULT_NUMBER_FORMAT, compact: true },
    },
    shape: { borderRadius: 0 },
    size: { length: 200, thickness: 20 },
    ticks: HIDDEN_LINE,
    title: AXIS_TITLE,
    visible: true,
  },
  tooltip: {
    border: null,
    material: null,
    numberFormat: DEFAULT_NUMBER_FORMAT,
    shadows: null,
    shape: { borderRadius: 18 },
    spacing: { gap: 4, padding: 10 },
    textStyle: { ...CHART_TEXT_STYLE, fontSize: 13 },
    visible: true,
  },
}

// ===== CHART =================================================================
/** A chart: its type, what it reads and how it looks (2.1). */
export type Chart = VisualBase & {
  kind: 'chart'
  type: ChartType
  data: ChartData
  appearance: ChartAppearance
}

/** What the forms of a chart read: setup, chart, blueprint and style. */
export type ChartFormContext = FormContext<
  Chart,
  ResolvedChartData,
  ChartTypeDefinition
>

// ===== DEFINITION ============================================================
/** The blueprint of charts, with their resolved data and their types. */
export type ChartDefinition = VisualDefinition<
  Chart,
  ResolvedChartData,
  ChartTypeDefinition
>

/**
 * Look of a new chart: the defaults, with data labels on for the types
 * that start with them, e.g. a pie shows its shares right away.
 * @param type Definition of the chart type.
 * @returns The appearance of the new chart.
 */
function createChartAppearance(type: ChartTypeDefinition): ChartAppearance {
  const { marks } = DEFAULT_CHART_APPEARANCE
  return {
    ...DEFAULT_CHART_APPEARANCE,
    marks: {
      ...marks,
      labels: { ...marks.labels, visible: type.dataLabelsOnCreate },
    },
  }
}

/**
 * Blueprint of a chart (4.1): its types, defaults, content, the sections
 * of the Format tab and what the Setup tab edits. Container and title
 * get their sections with the other kinds (8.4).
 */
export const chartDefinition: ChartDefinition = {
  kind: 'chart',
  label: 'Chart',
  pluralLabel: 'Charts',
  icon: ChartColumn,
  types: chartTypeDefinitions,
  defaultSize: { height: 42, width: 30 },
  minSize: { height: 30, width: 15 },
  defaultData: DEFAULT_CHART_DATA,
  defaultAppearance: DEFAULT_CHART_APPEARANCE,
  createAppearance: createChartAppearance,
  resolveData: resolveChartData,
  resolveAppearance: resolveChartAppearance,
  getDefaultTitle: getDefaultChartTitle,
  Content: ChartContent,
  sections: [
    MARKS_SECTION_FORM,
    createAxisSectionForm('x'),
    createAxisSectionForm('y'),
    LEGEND_SECTION_FORM,
    COLOR_SCALE_SECTION_FORM,
    TOOLTIP_SECTION_FORM,
  ],
  setup: [
    {
      form: ORDER_GROUP_FORM,
      title: 'Order',
      when: ({ data }) => data.order !== null,
    },
  ],
  slotSettings: {
    aggregation: AGGREGATION_CONTROL_FORM,
    colorAggregation: MEASURE_AGGREGATION_CONTROL_FORM,
    timeGrain: TIME_GRAIN_CONTROL_FORM,
  },
  getFieldSlots: getChartFieldSlots,
  setField: setChartField,
}
