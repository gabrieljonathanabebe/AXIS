import { DEFAULT_TITLE } from '@/shared/blocks/title'
import { mergePatch } from '@/shared/mergePatch'
import { createContainer } from './container'
import { findFreePlace } from './place'
import { getVisualDefinition } from './registry'

import type { Card } from '@/cards/cardDefinition'
import type { Chart } from '@/charts/chartDefinition'
import type { Place } from '@/shared/blocks/place'
import type { AnyVisual, VisualPatch } from './definition/visualDefinition'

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

/**
 * Applies a patch to a visual, whatever changes: a drag, a color, a field
 * or the type. Parts without a change stay the same objects, so moving a
 * chart neither queries nor draws its content again.
 * @param visual Visual to change.
 * @param patch Changed keys, by part.
 * @returns The changed visual, or the visual itself without a change.
 */
export function updateVisual<V extends AnyVisual>(
  visual: V,
  patch: VisualPatch<V>,
): V {
  return mergePatch(visual, {
    type: patch.type ?? visual.type,
    container: mergePatch(visual.container, patch.container),
    title: mergePatch(visual.title, patch.title),
    data: mergePatch(visual.data, patch.data),
    appearance: mergePatch(visual.appearance, patch.appearance),
  })
}

/**
 * Copies a visual into the first free place of its size.
 * @param source Visual to copy.
 * @param visuals Visuals already on the page.
 * @returns The copy with a new ID, ready for `visual/add`.
 */
export function copyVisual(source: Visual, visuals: Visual[]): Visual {
  const container = findFreePlace(visuals, source.container.size)
  return { ...updateVisual(source, { container }), id: crypto.randomUUID() }
}

/**
 * Finds a visual by its ID, e.g. the active one.
 * @param visuals Visuals on the page.
 * @param id ID to look for, or null when no visual is active.
 * @returns The visual, or null.
 */
export function findVisual(
  visuals: Visual[],
  id: string | null,
): Visual | null {
  return visuals.find((visual) => visual.id === id) ?? null
}

/**
 * The title a visual shows: its own text, else the default of its kind.
 * @param visual Visual with the title.
 * @param data Its data, resolved by the blueprint of its kind.
 * @returns E.g. "Sum of revenue by month".
 */
export function getVisualTitle(visual: Visual, data: unknown): string {
  const { getDefaultTitle } = getVisualDefinition(visual.kind)
  return visual.title.text ?? getDefaultTitle(data)
}
