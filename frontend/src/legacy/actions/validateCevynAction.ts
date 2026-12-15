import {
  chartDefinitions,
  getChartDefinition,
  getSemanticCompatibility,
} from '@/legacy/charts/chartDefinitions'
import { findObject } from '@/legacy/objects/objectList'

import type { EncodingKey } from '@/legacy/charts/chartDefinitions'
import type { ChartEncoding, ChartType } from '@/legacy/charts/types'
import type { Dataset } from '@/legacy/datasets/types'
import type { Aggregation } from '@/legacy/queries/types'
import type { WorkspaceState } from '@/legacy/workspace/types'
import type { CevynAction } from './types'

// ===== HELPERS ===============================================================
function validateChartType(chartType: ChartType): string[] {
  return Object.hasOwn(chartDefinitions, chartType)
    ? []
    : [`Unknown chart type "${chartType}".`]
}

function validateEncoding(
  chartType: ChartType,
  encoding: ChartEncoding,
  dataset: Dataset,
): string[] {
  const definition = getChartDefinition(chartType)
  return Object.entries(encoding).flatMap(([encodingKey, fieldName]) => {
    if (fieldName === undefined) {
      return []
    }
    const field = dataset.fields.find(({ name }) => name === fieldName)
    if (!field) {
      return [`Unknown field "${fieldName}".`]
    }
    const compatibility = getSemanticCompatibility(
      definition,
      encodingKey as EncodingKey,
      field.semantic_role,
    )
    return compatibility === 'invalid'
      ? [
          `Field "${fieldName}" cannot be used as "${encodingKey}" ` +
            `in a ${definition.label} chart.`,
        ]
      : []
  })
}

function validateAggregation(
  chartType: ChartType,
  aggregation: Aggregation,
): string[] {
  const definition = getChartDefinition(chartType)
  return definition.supportedAggregations.includes(aggregation)
    ? []
    : [
        `Aggregation "${aggregation}" is not supported ` +
          `by a ${definition.label} chart.`,
      ]
}

// ===== FUNCTION ==============================================================
/**
 * Checks a Cevyn action against the chart registry and the draft workspace.
 * @param action Parsed action to check.
 * @param state Draft workspace, including earlier actions of the batch.
 * @param dataset Fields the action may use.
 * @returns Error messages, empty when the action is valid.
 */
export function validateCevynAction(
  action: CevynAction,
  state: WorkspaceState,
  dataset: Dataset,
): string[] {
  if (action.type === 'chart/create') {
    const typeErrors = validateChartType(action.chartType)
    if (typeErrors.length > 0) {
      return typeErrors
    }
    return [
      ...validateEncoding(action.chartType, action.encoding ?? {}, dataset),
      ...(action.aggregation
        ? validateAggregation(action.chartType, action.aggregation)
        : []),
    ]
  }

  const chart = findObject(state.objects, action.chartId)
  if (chart?.kind !== 'chart') {
    return [`Unknown chart "${action.chartId}".`]
  }
  switch (action.type) {
    case 'chart/remove':
    case 'chart/setTitle':
      return []
    case 'chart/setType':
      return validateChartType(action.chartType)
    case 'chart/updateAggregation':
      return validateAggregation(chart.type, action.aggregation)
    case 'chart/updateEncoding':
      return validateEncoding(chart.type, action.encoding, dataset)
  }
}
