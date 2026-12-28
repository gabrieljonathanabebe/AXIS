import { cardDefinition } from '@/cards/cardDefinition'
import { chartDefinition } from '@/charts/chartDefinition'

import type { VisualDefinition } from './definition/visualDefinition'
import type { Visual, VisualKind } from './visual'

/**
 * The blueprint of every kind; a missing kind or one under the wrong key
 * is a type error. Each blueprint checks itself against its own type.
 */
export const visualDefinitions = {
  chart: chartDefinition,
  card: cardDefinition,
} satisfies { [K in VisualKind]: { kind: K } }

/**
 * Looks up the blueprint of a kind. The cast is needed because TypeScript
 * cannot tie a visual to the blueprint of its own kind (4.3).
 * @param kind Kind of a visual, e.g. `chart`.
 * @returns Its blueprint, as code for all kinds reads it.
 */
export function getVisualDefinition(
  kind: VisualKind,
): VisualDefinition<Visual> {
  return visualDefinitions[kind] as unknown as VisualDefinition<Visual>
}
