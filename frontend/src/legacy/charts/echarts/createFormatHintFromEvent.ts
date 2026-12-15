import { getElementRect } from './getElementRect'

import type { ECElementEvent } from 'echarts'
import type { ChartFormatElement } from '@/legacy/charts/types'
import type { ElementRect } from '@/legacy/objects/object'

// ===== TYPES =================================================================
/** A format element under the pointer and its bounds inside the canvas. */
type ChartFormatHint = {
  element: ChartFormatElement
  rect: ElementRect
}

// ===== CONSTANTS =============================================================
const axisByComponentType: Partial<Record<string, ChartFormatElement>> = {
  xAxis: 'xAxis',
  yAxis: 'yAxis',
}

const axisLabelsByComponentType: Partial<Record<string, ChartFormatElement>> = {
  xAxis: 'xAxisLabels',
  yAxis: 'yAxisLabels',
}

// ===== FUNCTION ==============================================================
/**
 * Finds the format element under the pointer and measures it as a whole:
 * the title of an axis, its labels with all ticks. Marks are measured one
 * by one, a line as its whole path; a data label is the text ECharts
 * attaches to its mark. Legend and color scale are HTML and report
 * themselves.
 * @param event ECharts mouse event; axes, their titles and lines emit it
 *   via `triggerEvent`.
 * @returns Element and bounds inside the canvas, or null for other events.
 */
export function createFormatHintFromEvent(
  event: ECElementEvent,
): ChartFormatHint | null {
  const target = event.event?.target
  if (!target) {
    return null
  }
  const axis = axisByComponentType[event.componentType]
  if (axis && event.targetType === 'axisName') {
    return { element: axis, rect: getElementRect(target) }
  }
  const axisLabels = axisLabelsByComponentType[event.componentType]
  if (axisLabels && event.targetType === 'axisLabel') {
    let labels = target
    while (!labels.isGroup && labels.parent) {
      labels = labels.parent
    }
    return { element: axisLabels, rect: getElementRect(labels) }
  }
  if (event.componentType === 'series') {
    const label = target.parent
    return label?.type === 'text'
      ? { element: 'dataLabels', rect: getElementRect(label) }
      : { element: 'marks', rect: getElementRect(target) }
  }
  return null
}
