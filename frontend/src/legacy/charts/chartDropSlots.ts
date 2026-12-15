import {
  getChartDefinition,
  getSemanticCompatibility,
} from './chartDefinitions'

import type { DataField } from '@/legacy/datasets/types'
import type { ObjectDropSlot } from '@/legacy/objects/object'
import type { ChartAction, ChartInstance } from './types'

// ===== FUNCTIONS =============================================================
/**
 * Lists one drop slot per encoding of a chart, e.g. X and Y of a bar,
 * with the field it holds and how well the dragged field fits there.
 * @param chart Chart the field is dragged over.
 * @param field Dragged field.
 * @returns The slots in the order of the chart type's encodings.
 */
export function getChartDropSlots(
  chart: ChartInstance,
  field: DataField,
): ObjectDropSlot[] {
  const definition = getChartDefinition(chart.type)
  return definition.encodings.map(({ key, label }) => ({
    currentFieldName: chart.spec.data.encoding[key] ?? null,
    fit: getSemanticCompatibility(definition, key, field.semantic_role),
    key,
    label,
  }))
}

/**
 * Sets a dropped field as the encoding of its slot, e.g. Country on X.
 * @param chartId Chart the field was dropped on.
 * @param slot Key of the encoding.
 * @param field Dropped field.
 * @returns The action that changes the encoding.
 */
export function dropChartField(
  chartId: string,
  slot: string,
  field: DataField,
): ChartAction {
  return {
    type: 'chart/updateEncoding',
    objectId: chartId,
    patch: { [slot]: field.name },
  }
}
