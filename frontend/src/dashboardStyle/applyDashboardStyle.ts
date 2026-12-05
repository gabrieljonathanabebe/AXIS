import { createDefaultTitle } from '@/objects/object'
import { getObjectDefinition } from '@/objects/objectRegistry'
import { takeStyleColors } from '@/shared/takeStyleColors'
import { resolveStyle } from './resolveStyle'

import type { ObjectInstance } from '@/objects/objectRegistry'
import type { WorkspaceAction, WorkspaceState } from '@/workspace/types'
import type { ResolvedStyle, StyleRecipe } from './types'

// ===== HELPERS ===============================================================
/**
 * Restyles one object: its container completely from the material, the
 * colors of its title from the defaults in the style, its content as its
 * kind decides, e.g. a chart also takes the tooltip surface completely.
 * @param object Object on the canvas.
 * @param style Style to apply.
 * @returns Container, title and content action of the object.
 */
function createObjectStyleActions(
  object: ObjectInstance,
  style: ResolvedStyle,
): WorkspaceAction[] {
  const { restyle } = getObjectDefinition(object.kind)
  return [
    {
      type: 'object/updateContainer',
      objectId: object.id,
      patch: style.container,
    },
    {
      type: 'object/updateTitle',
      objectId: object.id,
      patch: takeStyleColors(object.title, createDefaultTitle(style)),
    },
    restyle(object, style),
  ]
}

// ===== FUNCTION ==============================================================
/**
 * Turns applying a style into workspace actions: the recipe and its canvas
 * on the dashboard, then container and colors of every object. Dispatched
 * as one batch, so one undo step reverts all of it.
 * @param state Current workspace.
 * @param recipe Recipe of the style to apply.
 * @returns Actions that write the real values of the style.
 */
export function createApplyStyleActions(
  state: WorkspaceState,
  recipe: StyleRecipe,
): WorkspaceAction[] {
  const style = resolveStyle(recipe)
  return [
    {
      type: 'dashboard/update',
      patch: { canvas: style.canvas, style: recipe },
    },
    ...state.objects.flatMap((object) => {
      return createObjectStyleActions(object, style)
    }),
  ]
}
