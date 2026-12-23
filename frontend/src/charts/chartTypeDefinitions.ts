import {
  ChartColumn,
  ChartLine,
  ChartPie,
  ChartScatter,
  Donut,
} from 'lucide-react'

import type { SemanticRole } from '@/datasets/types'
import type { VisualTypeDefinition } from '@/visuals/definition/visualDefinition'

// ===== TYPES =================================================================
/** A type of chart: one tile in the picker, swappable in the type switcher. */
export type ChartType = 'scatter' | 'line' | 'bar' | 'pie' | 'donut'

/** The fields a chart shows, by name; one color channel for all types. */
export type ChartEncoding = {
  x?: string
  y?: string
  color?: string
  size?: string
}

/** A place for a field in the encoding, e.g. the X axis. */
export type EncodingKey = keyof ChartEncoding

/** Axes and plot area, or a circle of slices. */
export type ChartCoordinates = 'cartesian' | 'radial'

/** One value per group of rows, or every row as its own point. */
export type ChartDataMode = 'aggregated' | 'points'

/** The shape that stands for one value. */
export type ChartMark = 'bar' | 'line' | 'point' | 'slice'

/** Where a data label sits next to its mark; `right` is outside a slice. */
export type DataLabelPlacement = 'top' | 'right' | 'inside'

/** Whether the tooltip shows one mark or all marks at one X value. */
export type TooltipTrigger = 'item' | 'axis'

/**
 * One encoding of a type; it becomes a field slot. The roles say how well
 * a field fits: recommended, supported or (neither) invalid.
 */
export type EncodingDefinition = {
  key: EncodingKey
  label: string
  required: boolean
  recommendedRoles: SemanticRole[]
  supportedRoles: SemanticRole[]
}

/** What a chart type is: everything code may ask instead of its name (M6). */
export type ChartTypeDefinition = VisualTypeDefinition & {
  coordinates: ChartCoordinates
  dataMode: ChartDataMode
  mark: ChartMark
  hasHole: boolean
  encodings: EncodingDefinition[]
  dataLabelPlacements: DataLabelPlacement[]
  dataLabelsOnCreate: boolean
  tooltipTrigger: TooltipTrigger
}

// ===== CONSTANTS =============================================================
/** Slots of pie and donut: the category colors the slices, so no Color. */
const radialEncodings: EncodingDefinition[] = [
  {
    key: 'x',
    label: 'Category',
    required: true,
    recommendedRoles: ['dimension'],
    supportedRoles: ['temporal'],
  },
  {
    key: 'y',
    label: 'Value',
    required: false,
    recommendedRoles: ['measure'],
    supportedRoles: ['dimension', 'temporal'],
  },
]

/** Y of line and bar: a measure is aggregated, any other field counted. */
const aggregatedYEncoding: EncodingDefinition = {
  key: 'y',
  label: 'Y axis',
  required: false,
  recommendedRoles: ['measure'],
  supportedRoles: ['dimension', 'temporal'],
}

/** Every chart type; a missing type is a type error (4.2). */
export const chartTypeDefinitions = {
  scatter: {
    label: 'Scatter',
    icon: ChartScatter,
    coordinates: 'cartesian',
    dataMode: 'points',
    mark: 'point',
    hasHole: false,
    encodings: [
      {
        key: 'x',
        label: 'X axis',
        required: true,
        recommendedRoles: ['measure'],
        supportedRoles: ['temporal'],
      },
      {
        key: 'y',
        label: 'Y axis',
        required: true,
        recommendedRoles: ['measure'],
        supportedRoles: [],
      },
      {
        key: 'color',
        label: 'Color',
        required: false,
        recommendedRoles: ['dimension'],
        supportedRoles: ['measure', 'temporal'],
      },
      {
        key: 'size',
        label: 'Size',
        required: false,
        recommendedRoles: ['measure'],
        supportedRoles: [],
      },
    ],
    dataLabelPlacements: ['right', 'top', 'inside'],
    dataLabelsOnCreate: false,
    tooltipTrigger: 'item',
  },
  line: {
    label: 'Line',
    icon: ChartLine,
    coordinates: 'cartesian',
    dataMode: 'aggregated',
    mark: 'line',
    hasHole: false,
    encodings: [
      {
        key: 'x',
        label: 'X axis',
        required: true,
        recommendedRoles: ['temporal'],
        supportedRoles: ['dimension', 'measure'],
      },
      aggregatedYEncoding,
      {
        key: 'color',
        label: 'Color',
        required: false,
        recommendedRoles: ['dimension'],
        supportedRoles: [],
      },
    ],
    dataLabelPlacements: ['top', 'right', 'inside'],
    dataLabelsOnCreate: false,
    tooltipTrigger: 'axis',
  },
  bar: {
    label: 'Bar',
    icon: ChartColumn,
    coordinates: 'cartesian',
    dataMode: 'aggregated',
    mark: 'bar',
    hasHole: false,
    encodings: [
      {
        key: 'x',
        label: 'X axis',
        required: true,
        recommendedRoles: ['dimension'],
        supportedRoles: ['temporal'],
      },
      aggregatedYEncoding,
      {
        key: 'color',
        label: 'Color',
        required: false,
        recommendedRoles: ['dimension'],
        supportedRoles: ['measure'],
      },
    ],
    dataLabelPlacements: ['top', 'inside'],
    dataLabelsOnCreate: false,
    tooltipTrigger: 'axis',
  },
  pie: {
    label: 'Pie',
    icon: ChartPie,
    coordinates: 'radial',
    dataMode: 'aggregated',
    mark: 'slice',
    hasHole: false,
    encodings: radialEncodings,
    dataLabelPlacements: ['right', 'inside'],
    dataLabelsOnCreate: true,
    tooltipTrigger: 'item',
  },
  donut: {
    label: 'Donut',
    icon: Donut,
    coordinates: 'radial',
    dataMode: 'aggregated',
    mark: 'slice',
    hasHole: true,
    encodings: radialEncodings,
    dataLabelPlacements: ['right', 'inside'],
    dataLabelsOnCreate: true,
    tooltipTrigger: 'item',
  },
} satisfies Record<ChartType, ChartTypeDefinition>

// ===== FUNCTIONS =============================================================
/**
 * Looks up what a chart type is.
 * @param type The chart's type, e.g. `bar`.
 * @returns Its definition: slots, marks, data mode.
 */
export function getChartTypeDefinition(type: ChartType): ChartTypeDefinition {
  return chartTypeDefinitions[type]
}
