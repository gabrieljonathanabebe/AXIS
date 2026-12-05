import type { ResolvedStyle } from '@/dashboardStyle/types'
import type { DataField } from '@/datasets/types'
import type {
  ContainerFormatElement,
  ObjectBase,
  ObjectContainer,
  TitleFormatElement,
} from '@/objects/object'
import type {
  Aggregation,
  GroupAggregation,
  SortDirection,
} from '@/queries/types'
import type { ColorValue } from '@/shared/colorValue'
import type { Effect } from '@/shared/effect'
import type { Fill } from '@/shared/fill'
import type {
  DateFormat,
  NumberFormat,
  TimeGrain,
} from '@/shared/format/valueFormats'
import type { Layout } from '@/shared/layout'
import type { GradientStop } from '@/shared/paint'
import type { Position } from '@/shared/position'
import type { StrokeAppearance, StrokeStyle } from '@/shared/strokeStyle'
import type { Surface } from '@/shared/surface'
import type { TextStyle } from '@/shared/textStyle'
import type { Title } from '@/shared/title'

// ===== ACTIONS ===============================================================
/** Changes to the content of one chart; the chart reducer applies them. */
export type ChartAction =
  | {
      type: 'chart/setType'
      objectId: string
      chartType: ChartType
      defaultSpec: ChartSpec
    }
  | {
      type: 'chart/updateAppearance'
      objectId: string
      patch: Partial<ChartAppearanceSpec>
    }
  | {
      type: 'chart/updateData'
      objectId: string
      patch: ChartDataPatch
    }
  | {
      type: 'chart/updateEncoding'
      objectId: string
      patch: Partial<ChartEncoding>
    }
  | {
      type: 'chart/updateInteraction'
      objectId: string
      patch: Partial<ChartInteractionSpec>
    }

export type SetAppearance = <TKey extends keyof ChartAppearanceSpec>(
  key: TKey,
  value: ChartAppearanceSpec[TKey],
) => void

export type SetInteraction = <TKey extends keyof ChartInteractionSpec>(
  key: TKey,
  value: ChartInteractionSpec[TKey],
) => void

export type SetChartType = (type: ChartType) => void

export type SetEncodingField = (
  axis: keyof ChartEncoding,
  fieldName: string,
) => void

/** Everything the format popover and the Build panel change on a chart. */
export type ChartActions = {
  setAppearance: SetAppearance
  setChartType: SetChartType
  setContainer: (container: ObjectContainer) => void
  setData: (patch: ChartDataPatch) => void
  setEncodingField: SetEncodingField
  setInteraction: SetInteraction
  setTitle: (title: Title) => void
}

/** What a chart format group needs: the chart, its fields and actions. */
export type ChartFormatProps = {
  actions: ChartActions
  chart: ChartInstance
  fields: DataField[]
  style: ResolvedStyle
}

// ===== AXIS ==================================================================
export type AxisAppearance = {
  visible: boolean
  title: AxisTitleAppearance
  min: number | null
  max: number | null
  gridLines: StrokeAppearance
  labels: AxisLabelsAppearance
  line: StrokeAppearance
}

export type AxisLabelsAppearance = {
  dateFormat: DateFormat
  numberFormat: NumberFormat
  rotation: number
  textStyle: Omit<TextStyle, 'textAlign'>
  tickCount: number | null
  valueType: AxisValueType
}

/** Title of an axis; text, style and visibility match the object title. */
export type AxisTitleAppearance = Pick<Title, 'text' | 'visible'> & {
  textStyle: Omit<TextStyle, 'textAlign'>
}

/** What the labels of an axis show; numbers use its number format. */
type AxisValueType = 'number' | 'date'

// ===== BAR ===================================================================
type BarAppearance = {
  border: StrokeAppearance
  borderRadius: number
  barWidth: number
  effect: Effect
  fill: Fill
}

// ===== CHART =================================================================
export type ChartAggregationKey = keyof Pick<
  ChartDataSpec,
  'aggregation' | 'colorAggregation'
>

export type ChartAppearanceSpec = {
  dataColor: DataColor
  colorScale: ColorScaleAppearance
  xAxis: AxisAppearance
  yAxis: AxisAppearance
  dataLabels: DataLabelsAppearance
  legend: LegendAppearance
  scatter: ScatterAppearance
  line: LineAppearance
  bar: BarAppearance
  pie: PieAppearance
  tooltip: TooltipAppearance
}

/** How the chart sorts and limits the categories on X. */
export type ChartCategoryOrder = Pick<ChartDataSpec, 'limit' | 'sort'>

export type ChartDataSpec = {
  encoding: ChartEncoding
  aggregation: Aggregation
  colorAggregation: GroupAggregation
  timeGrain: TimeGrain | null
  sort: ChartSort
  limit: ChartLimit | null
}

/** Change of the data of a chart, except the encoding. */
export type ChartDataPatch = Partial<Omit<ChartDataSpec, 'encoding'>>

// Field names; roles and types are resolved from the dataset when read.
export type ChartEncoding = {
  x?: string
  y?: string
  color?: string
  size?: string
  series?: string
}

/** Chart elements that can be formatted directly on the chart. */
export type ChartFormatElement =
  | keyof Pick<ChartAppearanceSpec, 'dataLabels' | 'legend' | 'xAxis' | 'yAxis'>
  | 'colorScale'
  | 'colorScaleLabels'
  | 'colorScaleTitle'
  | ContainerFormatElement
  | 'marks'
  | TitleFormatElement
  | 'tooltip'
  | 'xAxisLabels'
  | 'yAxisLabels'

/** A chart on the canvas: the shared object fields plus its content. */
export type ChartInstance = ObjectBase & {
  kind: 'chart'
  type: ChartType
  spec: ChartSpec
}

/** What adds a chart: its type, the rest are defaults. */
export type ChartTemplate = { chartType: ChartType; kind: 'chart' }

export type ChartInteractionSpec = {
  tooltip: {
    enabled: boolean
    numberFormat: NumberFormat
    delay: number
  }
}

/** Keeps the categories with the largest or smallest total value. */
export type ChartLimit = {
  kind: 'top' | 'bottom'
  count: number
}

/** Order of the categories: by their total value or by their name. */
export type ChartSort = {
  by: 'value' | 'category'
  direction: SortDirection
}

export type ChartSpec = {
  data: ChartDataSpec
  appearance: ChartAppearanceSpec
  interaction: ChartInteractionSpec
}

export type ChartType = 'scatter' | 'line' | 'bar' | 'pie' | 'donut'

// ===== COLOR =================================================================
/**
 * Look of the continuous color scale next to the chart, built like an
 * axis; its colors and range belong to the data color (`DataColor`).
 */
export type ColorScaleAppearance = {
  visible: boolean
  position: Pick<Position, 'alignment' | 'side'>
  /** Size of the bar along its side and across it, in pixels. */
  size: { length: number; thickness: number }
  /** Corners and border of the bar; its fill is the data color. */
  bar: Pick<Surface, 'border' | 'shape'>
  title: AxisTitleAppearance
  labels: ColorScaleLabelsAppearance
  ticks: StrokeAppearance
}

/**
 * Data color of the marks, one place per way the encoding colors them:
 * one color without a color field, a palette for categories and a scale
 * for a measure. Which one counts follows from the encoding
 * (`getColorEncodingMode`); the others keep their values.
 */
type DataColor = {
  color: ColorValue
  palette: DataPalette
  scale: DataColorScale
}

/**
 * Gradient of a measure from its minimum to its maximum; a bound of
 * `null` comes from the data.
 */
export type DataColorScale = {
  max: number | null
  min: number | null
  stops: GradientStop[]
}

/**
 * Colors of the categories in order. An object, so that a color per
 * category can join it later (#46).
 */
type DataPalette = {
  colors: ColorValue[]
  kind: 'palette'
}

/**
 * Values along the continuous color scale: like the labels of an axis,
 * without rotation and dates, since the color field is always a number.
 */
type ColorScaleLabelsAppearance = Pick<
  AxisLabelsAppearance,
  'numberFormat' | 'textStyle' | 'tickCount'
> & {
  visible: boolean
}

// ===== INTERACTION ===========================================================
/**
 * Look of the data tooltip: its padding and the gap between its rows, its
 * surface parts, drawn as CSS, and its text; the color and weight are
 * those of the values, the labels fade the color. What it shows and when
 * is interaction.
 */
export type TooltipAppearance = Surface & {
  layout: Pick<Layout, 'gap' | 'padding'>
  textStyle: Omit<TextStyle, 'textAlign'>
}

/** What the tooltip shows: the hovered mark or all marks at one X. */
export type TooltipTrigger = 'item' | 'axis'

// ===== LABEL =================================================================
export type DataLabelPosition = 'top' | 'right' | 'inside'

export type DataLabelsAppearance = {
  visible: boolean
  numberFormat: NumberFormat
  position: Pick<Position<DataLabelPosition>, 'side'>
  textStyle: Omit<TextStyle, 'textAlign'>
}

// ===== LEGEND ================================================================
/**
 * Look of the legend: where it sits, its spacing, its text and, like a
 * container, the parts of its surface: shape, background, border, effects.
 */
export type LegendAppearance = Surface & {
  visible: boolean
  layout: Pick<Layout, 'gap' | 'padding'>
  position: Pick<Position, 'alignment' | 'side'>
  symbol: 'auto' | 'circle' | 'rect' | 'line'
  textStyle: Omit<TextStyle, 'textAlign'>
  /** Whether too many entries page by scrolling; `plain` shows all. */
  overflow: 'auto' | 'plain' | 'scroll'
  itemWidth: number
  itemHeight: 14
  inactiveColor: ColorValue
}

/**
 * One entry of the legend as the chart draws it: the name of a series or
 * category and its color, e.g. a palette color.
 */
export type LegendEntry = {
  color: string
  name: string
  /** Shown text if it differs from the name, e.g. a formatted date. */
  label?: string
}

// ===== LINE ==================================================================
type LineAppearance = {
  stroke: StrokeStyle
  smooth: boolean
  points: LinePoints
  areaFill: boolean
  area: Fill
  effect: Effect
}

/**
 * Whether a line shows its points: `auto` only while there are few enough
 * to read as points, not as a bead chain.
 */
export type LinePoints = 'auto' | 'on' | 'off'

// ===== PIE ===================================================================
/** Segments of pie and donut charts; the inner radius applies to donuts. */
type PieAppearance = {
  border: StrokeAppearance
  effect: Effect
  fill: Fill
  innerRadius: number
}

// ===== SCATTER ===============================================================
type ScatterAppearance = {
  border: StrokeAppearance
  effect: Effect
  fill: Fill
  pointSize: number
  sizeRange: ScatterSizeRange
  symbol: ScatterSymbol
}

export type ScatterSizeRange = {
  min: number
  max: number
}

export type ScatterSymbol = 'circle' | 'rect' | 'triangle' | 'diamond'
