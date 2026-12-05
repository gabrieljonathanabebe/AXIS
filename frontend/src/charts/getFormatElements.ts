import { isRadialChartType } from './chartDefinitions'
import { getColorEncodingMode } from './getColorEncodingMode'
import { isLegendRelevant } from './isLegendRelevant'

import type { DataField } from '@/datasets/types'
import type { ObjectFormatElement } from '@/objects/objectRegistry'
import type { ChartFormatElement, ChartInstance } from './types'

const chartFormatElements: readonly ObjectFormatElement[] = [
  'colorScale',
  'colorScaleLabels',
  'colorScaleTitle',
  'container',
  'dataLabels',
  'legend',
  'marks',
  'title',
  'tooltip',
  'xAxis',
  'xAxisLabels',
  'yAxis',
  'yAxisLabels',
] satisfies ChartFormatElement[]

/**
 * Tells whether a format element belongs to charts.
 * @param element Element of a format target, or null when none is open.
 * @returns True for container, title, marks, data labels, tooltip, axes,
 *   axis labels, legend, and color scale with its title and labels.
 */
export function isChartFormatElement(
  element: ObjectFormatElement | null,
): element is ChartFormatElement {
  return element !== null && chartFormatElements.includes(element)
}

/**
 * Lists the elements of a chart that the format panel offers, in reading
 * order; small elements like the data labels are groups of these.
 * @param chart Chart whose elements are listed.
 * @param fields Dataset fields, which decide whether a legend or a color
 *   scale is relevant.
 * @returns The container, title, marks, the axes of cartesian charts, a
 *   relevant legend and a continuous color scale.
 */
export function getFormatElements(
  chart: ChartInstance,
  fields: DataField[],
): ChartFormatElement[] {
  const elements: ChartFormatElement[] = ['container', 'title', 'marks']
  if (!isRadialChartType(chart.type)) {
    elements.push('xAxis', 'yAxis')
  }
  if (isLegendRelevant(chart, fields)) {
    elements.push('legend')
  }
  if (
    getColorEncodingMode(chart.type, chart.spec.data.encoding, fields) ===
    'continuous'
  ) {
    elements.push('colorScale')
  }
  return elements
}
