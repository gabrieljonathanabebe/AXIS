import { ChartColumn, LayoutPanelTop } from 'lucide-react'

import { cardObject } from '@/cards/cardObject'
import { chartObject } from '@/charts/chartObject'

import type { LucideIcon } from 'lucide-react'
import type {
  ObjectDefinition,
  ObjectGroup,
  ObjectKind,
  ObjectPickerOption,
} from './types'

// ===== TYPES =================================================================
/** Title and icon of a picker section. */
type ObjectGroupDefinition = {
  group: ObjectGroup
  icon: LucideIcon
  title: string
}

// ===== CONSTANTS =============================================================
export const objectDefinitions: {
  [TKind in ObjectKind]: ObjectDefinition<TKind>
} = {
  chart: chartObject,
  card: cardObject,
}

export const objectGroups: ObjectGroupDefinition[] = [
  { group: 'charts', icon: ChartColumn, title: 'Charts' },
  { group: 'cards', icon: LayoutPanelTop, title: 'Cards & Table' },
]

// ===== FUNCTIONS =============================================================
/** Looks up the blueprint of a kind of object. */
export function getObjectDefinition<TKind extends ObjectKind>(
  kind: TKind,
): ObjectDefinition<TKind> {
  return objectDefinitions[kind]
}

/**
 * Lists the picker options of one section, in registry order.
 * @param group Section of the Build panel picker.
 * @returns The options of every kind of object in that section.
 */
export function getGroupPickerOptions(
  group: ObjectGroup,
): ObjectPickerOption[] {
  return Object.values(objectDefinitions)
    .filter((definition) => definition.group === group)
    .flatMap((definition) => definition.options)
}
