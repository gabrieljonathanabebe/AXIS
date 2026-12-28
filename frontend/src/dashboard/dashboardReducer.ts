import { mergePatch } from '@/shared/mergePatch'
import { updateVisual } from '@/visuals/visual'

import type { VisualPatch } from '@/visuals/definition/visualDefinition'
import type { Visual } from '@/visuals/visual'
import type { Dashboard } from './dashboard'

// ===== TYPES =================================================================
/** Every change to the document; `visual/update` covers a whole visual. */
export type DashboardAction =
  | {
      type: 'dashboard/update'
      patch: Partial<Omit<Dashboard, 'visuals' | 'version'>>
    }
  | { type: 'visual/add'; visual: Visual }
  | { type: 'visual/update'; id: string; patch: VisualPatch<Visual> }
  | { type: 'visual/remove'; id: string }

// ===== REDUCER ===============================================================
/**
 * Applies one change to the document, from the editor or Ask Cevyn. An
 * unknown visual or a patch without new content gives back the same
 * dashboard, so no empty undo step is made (3.3).
 * @param dashboard Dashboard before the change.
 * @param action The change.
 * @returns The changed dashboard, or the same one.
 */
export function dashboardReducer(
  dashboard: Dashboard,
  action: DashboardAction,
): Dashboard {
  const { visuals } = dashboard
  switch (action.type) {
    case 'dashboard/update':
      return mergePatch(dashboard, action.patch)
    case 'visual/add':
      return { ...dashboard, visuals: [...visuals, action.visual] }
    case 'visual/update':
      return mergePatch(dashboard, {
        visuals: visuals.map((visual) => {
          return visual.id === action.id
            ? updateVisual(visual, action.patch)
            : visual
        }),
      })
    case 'visual/remove':
      return mergePatch(dashboard, {
        visuals: visuals.filter(({ id }) => id !== action.id),
      })
  }
}
