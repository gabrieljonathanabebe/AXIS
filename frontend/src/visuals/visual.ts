import { DEFAULT_TITLE } from '@/shared/blocks/title'
import { createContainer } from './container'
import { getVisualDefinition } from './registry'

import type { Card } from '@/cards/cardDefinition'
import type { Chart } from '@/charts/chartDefinition'
import type { Place } from '@/shared/blocks/place'

// ===== TYPES =================================================================
/** Everything that lies on the page, told apart by `kind` (2.1). */
export type Visual = Chart | Card

/** Kind of a visual, e.g. `chart`. */
export type VisualKind = Visual['kind']

/** What a visual reads, whatever its kind. */
export type VisualData = Visual['data']

// ===== FUNCTIONS =============================================================
/**
 * Creates a visual, the one way for the picker and Ask Cevyn (2.2). It
 * takes no style: what comes from the style is null. The cast is needed
 * because TypeScript cannot tie the parts to one kind (4.3).
 * @param kind Kind of the visual, e.g. `chart`.
 * @param type Type of that kind, e.g. `bar`.
 * @param data What is known about its data, e.g. the dataset.
 * @param place Place in the grid.
 * @returns The visual with a new ID and the defaults of its kind.
 */
export function createVisual<K extends VisualKind>(
  kind: K,
  type: Extract<Visual, { kind: K }>['type'],
  data: Partial<Extract<Visual, { kind: K }>['data']>,
  place: Place,
): Visual {
  const definition = getVisualDefinition(kind)
  return {
    id: crypto.randomUUID(),
    kind,
    type,
    container: createContainer(place),
    title: DEFAULT_TITLE,
    data: { ...definition.defaultData, ...data },
    appearance:
      definition.createAppearance?.(definition.types[type]) ??
      definition.defaultAppearance,
  } as Visual
}
