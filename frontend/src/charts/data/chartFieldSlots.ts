import { getChartTypeDefinition } from '@/charts/chartTypeDefinitions'

import type { Chart, ChartData } from '@/charts/chartDefinition'
import type {
  EncodingDefinition,
  EncodingKey,
} from '@/charts/chartTypeDefinitions'
import type { DataField } from '@/datasets/types'
import type {
  FieldSlot,
  VisualPatch,
} from '@/visuals/definition/visualDefinition'
import type { ResolvedChartData } from './resolveChartData'

// ===== TYPES =================================================================
/** How well a field fits a slot; the Setup tab sorts by it. */
type FieldFit = ReturnType<FieldSlot<Chart>['fit']>

/** A setting under a slot and when it shows there. */
type SlotSetting = {
  key: keyof ChartData
  shows: (slot: EncodingKey, data: ResolvedChartData) => boolean
}

// ===== CONSTANTS =============================================================
/** Slots that may hold the summed-up value: Y, or X while Y is empty. */
const VALUE_SLOTS: EncodingKey[] = ['y', 'x']

/**
 * What a field sums up stands under its slot: the grain under a date on
 * X, the aggregation under the value when more than count is possible,
 * the color aggregation under a measure on Color.
 */
const SLOT_SETTINGS: SlotSetting[] = [
  {
    key: 'timeGrain',
    shows: (slot, data) => slot === 'x' && data.timeGrain !== null,
  },
  {
    key: 'aggregation',
    shows: (slot, { aggregations, fields, valueField }) => {
      const valueSlot = VALUE_SLOTS.find((key) => {
        return fields[key] !== undefined && fields[key] === valueField
      })
      return slot === valueSlot && aggregations.length > 1
    },
  },
  {
    key: 'colorAggregation',
    shows: (slot, data) => slot === 'color' && data.colorAggregation !== null,
  },
]

// ===== HELPERS ===============================================================
/**
 * Tells how well a field fits an encoding, by its role alone; the dataset
 * is not checked yet (10.3).
 * @param encoding Encoding of the slot, e.g. X of a bar.
 * @param field Field to place.
 * @returns Recommended, supported or invalid.
 */
function getFieldFit(
  { recommendedRoles, supportedRoles }: EncodingDefinition,
  { semantic_role }: DataField,
): FieldFit {
  if (recommendedRoles.includes(semantic_role)) {
    return 'recommended'
  }
  return supportedRoles.includes(semantic_role) ? 'supported' : 'invalid'
}

/**
 * Lists the settings a slot shows now, e.g. the grain under a date.
 * @param slot Key of the slot.
 * @param data Resolved data of the chart.
 * @returns The keys of the settings, in a fixed order.
 */
function getSlotSettings(
  slot: EncodingKey,
  data: ResolvedChartData,
): (keyof ChartData)[] {
  return SLOT_SETTINGS.filter(({ shows }) => shows(slot, data)).map(
    ({ key }) => key,
  )
}

// ===== FUNCTIONS =============================================================
/**
 * Lists one slot per encoding of the type, e.g. X, Y and Color of a bar,
 * with its field and the settings it shows now.
 * @param chart Chart as stored; only its encoding counts.
 * @param data Resolved data, e.g. for the type and the aggregations.
 * @returns The slots in the order of the type's encodings.
 */
export function getChartFieldSlots(
  { data: { encoding } }: Pick<Chart, 'data'>,
  data: ResolvedChartData,
): FieldSlot<Chart>[] {
  return data.type.encodings.map((definition) => {
    const { key, label } = definition
    return {
      fieldName: encoding[key] ?? null,
      fit: (field) => getFieldFit(definition, field),
      key,
      label,
      settings: getSlotSettings(key, data),
    }
  })
}

/**
 * Puts a field in a slot or takes it out; only the encoding changes, so
 * aggregation and grain stay for the next field.
 * @param chart Type and data of the chart.
 * @param slot Key of the slot, e.g. "x".
 * @param field Field to place, or null to empty the slot.
 * @returns The change; none for a slot the type does not have.
 */
export function setChartField(
  chart: Pick<Chart, 'data' | 'type'>,
  slot: string,
  field: DataField | null,
): VisualPatch<Chart> {
  const encoding = getChartTypeDefinition(chart.type).encodings.find(
    ({ key }) => key === slot,
  )
  if (encoding === undefined) {
    return {}
  }
  const next = { ...chart.data.encoding }
  if (field === null) {
    delete next[encoding.key]
  } else {
    next[encoding.key] = field.name
  }
  return { data: { encoding: next } }
}
