import { createDefaultCardSpec } from '@/cards/createCardInstance'
import { createDefaultChartSpec } from '@/charts/createChartInstance'
import { createDefaultTitle } from '@/objects/object'
import { resolveStyle } from './resolveStyle'
import { takeStyleColors } from './takeStyleColors'

import type { ObjectInstance } from '@/objects/objectRegistry'
import type { WorkspaceAction, WorkspaceState } from '@/workspace/types'
import type { ResolvedStyle, StyleRecipe } from './types'

// ===== HELPERS ===============================================================
/**
 * Restyles one object: its container completely from the material, the
 * colors of its title and content from the defaults in the style; the
 * surface of a chart tooltip, like a container, comes completely.
 * @param object Object on the canvas.
 * @param style Style to apply.
 * @returns Container, title and appearance action of the object.
 */
function createObjectStyleActions(
  object: ObjectInstance,
  style: ResolvedStyle,
): WorkspaceAction[] {
  const containerAction: WorkspaceAction = {
    type: 'object/updateContainer',
    objectId: object.id,
    patch: style.container,
  }
  const titleAction: WorkspaceAction = {
    type: 'object/updateTitle',
    objectId: object.id,
    patch: takeStyleColors(object.title, createDefaultTitle(style)),
  }
  switch (object.kind) {
    case 'chart': {
      const appearance = takeStyleColors(
        object.spec.appearance,
        createDefaultChartSpec(object.type, style).appearance,
      )
      return [
        containerAction,
        titleAction,
        {
          type: 'chart/updateAppearance',
          objectId: object.id,
          patch: {
            ...appearance,
            tooltip: { ...appearance.tooltip, ...style.tooltip },
          },
        },
      ]
    }
    case 'card':
      return [
        containerAction,
        titleAction,
        {
          type: 'card/updateAppearance',
          objectId: object.id,
          patch: takeStyleColors(
            object.spec.appearance,
            createDefaultCardSpec(style).appearance,
          ),
        },
      ]
  }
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
