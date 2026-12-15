import {
  ChartColumn,
  ChartLine,
  ChartPie,
  ChartScatter,
  Donut,
} from 'lucide-react'

import {
  BarLabelInside,
  BarLabelTop,
  PointLabelInside,
  PointLabelRight,
  PointLabelTop,
  SliceLabelInside,
  SliceLabelOutside,
} from './chartIcons'

import type { LucideIcon } from 'lucide-react'
import type { SemanticRole } from '@/legacy/datasets/types'
import type { Aggregation } from '@/legacy/queries/types'
import type { OptionItem } from '@/shared/ui/primitives/optionItem'
import type {
  ChartEncoding,
  ChartType,
  DataLabelPosition,
  TooltipTrigger,
} from './types'

// ===== TYPES =================================================================

export type ChartCoordinates = 'cartesian' | 'radial'

export type ChartDataMode = 'aggregated' | 'points'

export type ChartDefinition = {
  type: ChartType
  label: string
  dataLabelPositions: OptionItem<DataLabelPosition>[]
  icon: LucideIcon
  coordinates: ChartCoordinates
  dataMode: ChartDataMode
  encodings: EncodingDefinition[]
  defaultAggregation: Aggregation
  supportedAggregations: Aggregation[]
  tooltipTrigger: TooltipTrigger
}

export type CompatibilityLevel = 'recommended' | 'supported' | 'invalid'

export type EncodingDefinition = {
  key: EncodingKey
  label: string
  required: boolean
  recommendedRoles: SemanticRole[]
  supportedRoles: SemanticRole[]
}

export type EncodingKey = keyof ChartEncoding

// ===== CONSTANTS =============================================================
const radialEncodings = [
  {
    key: 'x',
    label: 'Category',
    recommendedRoles: ['dimension'],
    required: true,
    supportedRoles: ['temporal'],
  },
  {
    key: 'y',
    label: 'Value',
    recommendedRoles: ['measure'],
    required: false,
    supportedRoles: ['dimension', 'temporal'],
  },
] satisfies EncodingDefinition[]

/** Label places on points, e.g. of a line or scatter chart. */
const pointDataLabelPositions = [
  { icon: PointLabelTop, label: 'Top', value: 'top' },
  { icon: PointLabelRight, label: 'Right', value: 'right' },
  { icon: PointLabelInside, label: 'Inside', value: 'inside' },
] satisfies OptionItem<DataLabelPosition>[]

/** Label places on bars: above the bar or inside it. */
const barDataLabelPositions = [
  { icon: BarLabelTop, label: 'Top', value: 'top' },
  { icon: BarLabelInside, label: 'Inside', value: 'inside' },
] satisfies OptionItem<DataLabelPosition>[]

/** Label places on pie segments; `right` stands for outside. */
const sliceDataLabelPositions = [
  { icon: SliceLabelOutside, label: 'Outside', value: 'right' },
  { icon: SliceLabelInside, label: 'Inside', value: 'inside' },
] satisfies OptionItem<DataLabelPosition>[]

export const chartDefinitions = {
  scatter: {
    type: 'scatter',
    label: 'Scatter',
    dataLabelPositions: pointDataLabelPositions,
    icon: ChartScatter,
    coordinates: 'cartesian',
    dataMode: 'points',
    defaultAggregation: 'none',
    supportedAggregations: ['none'],
    tooltipTrigger: 'item',
    encodings: [
      {
        key: 'x',
        label: 'X Axis',
        required: true,
        recommendedRoles: ['measure'],
        supportedRoles: ['temporal'],
      },
      {
        key: 'y',
        label: 'Y Axis',
        required: true,
        recommendedRoles: ['measure'],
        supportedRoles: [],
      },
      {
        key: 'color',
        label: 'Color',
        required: false,
        recommendedRoles: ['dimension'],
        supportedRoles: ['measure'],
      },
      {
        key: 'size',
        label: 'Size',
        required: false,
        recommendedRoles: ['measure'],
        supportedRoles: [],
      },
    ],
  },
  line: {
    type: 'line',
    label: 'Line',
    dataLabelPositions: pointDataLabelPositions,
    icon: ChartLine,
    coordinates: 'cartesian',
    dataMode: 'aggregated',
    defaultAggregation: 'sum',
    supportedAggregations: ['sum', 'mean', 'median', 'min', 'max', 'count'],
    tooltipTrigger: 'axis',
    encodings: [
      {
        key: 'x',
        label: 'X Axis',
        required: true,
        recommendedRoles: ['temporal'],
        supportedRoles: ['dimension', 'measure'],
      },
      {
        key: 'y',
        label: 'Y Axis',
        required: false,
        recommendedRoles: ['measure'],
        supportedRoles: ['dimension', 'temporal'],
      },
      {
        key: 'series',
        label: 'Series',
        required: false,
        recommendedRoles: ['dimension'],
        supportedRoles: [],
      },
    ],
  },
  bar: {
    type: 'bar',
    label: 'Bar',
    dataLabelPositions: barDataLabelPositions,
    coordinates: 'cartesian',
    dataMode: 'aggregated',
    icon: ChartColumn,
    defaultAggregation: 'sum',
    supportedAggregations: ['sum', 'mean', 'median', 'min', 'max', 'count'],
    tooltipTrigger: 'axis',
    encodings: [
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
      {
        key: 'series',
        label: 'Series',
        required: false,
        recommendedRoles: ['dimension'],
        supportedRoles: [],
      },
      {
        key: 'color',
        label: 'Color',
        required: false,
        recommendedRoles: ['measure'],
        supportedRoles: [],
      },
    ],
  },
  pie: {
    coordinates: 'radial',
    dataMode: 'aggregated',
    defaultAggregation: 'sum',
    encodings: radialEncodings,
    icon: ChartPie,
    label: 'Pie',
    dataLabelPositions: sliceDataLabelPositions,
    supportedAggregations: ['sum', 'mean', 'median', 'min', 'max', 'count'],
    tooltipTrigger: 'item',
    type: 'pie',
  },
  donut: {
    coordinates: 'radial',
    dataMode: 'aggregated',
    defaultAggregation: 'sum',
    encodings: radialEncodings,
    icon: Donut,
    label: 'Donut',
    dataLabelPositions: sliceDataLabelPositions,
    supportedAggregations: ['sum', 'mean', 'median', 'min', 'max', 'count'],
    tooltipTrigger: 'item',
    type: 'donut',
  },
} satisfies Record<ChartType, ChartDefinition>

export const chartDefinitionList = Object.values(chartDefinitions)

// ===== FUNCTIONS =============================================================
export function getChartDefinition(type: ChartType): ChartDefinition {
  return chartDefinitions[type]
}

export function getSemanticCompatibility(
  definition: ChartDefinition,
  encodingKey: EncodingKey,
  semanticRole: SemanticRole,
): CompatibilityLevel {
  const encoding = definition.encodings.find(({ key }) => {
    return key === encodingKey
  })

  if (!encoding) {
    return 'invalid'
  }

  if (encoding.recommendedRoles.includes(semanticRole)) {
    return 'recommended'
  }

  if (encoding.supportedRoles.includes(semanticRole)) {
    return 'supported'
  }

  return 'invalid'
}

/** Aggregated charts with a color encoding aggregate the color field too. */
export function hasAggregatedColor(
  type: ChartType,
  encoding: ChartEncoding,
): boolean {
  const definition = getChartDefinition(type)
  return (
    definition.dataMode === 'aggregated' &&
    definition.encodings.some(({ key }) => key === 'color') &&
    Boolean(encoding.color)
  )
}

export function isPointsChartType(type: ChartType): boolean {
  return getChartDefinition(type).dataMode === 'points'
}

export function isRadialChartType(type: ChartType): boolean {
  return getChartDefinition(type).coordinates === 'radial'
}

// Required encodings that are still empty, e.g. X of a new bar chart.
export function getMissingEncodings(
  type: ChartType,
  encoding: ChartEncoding,
): EncodingDefinition[] {
  return getChartDefinition(type).encodings.filter((definition) => {
    return definition.required && !encoding[definition.key]
  })
}
