import { GRAPHITE } from '@/style/styleRecipes'

import type { ResolvedStyle } from '@/style/resolveStyle'
import type { StyleRecipe } from '@/style/styleRecipes'
import type { Visual } from '@/visuals/visual'
import type { DashboardPage } from './page'

// ===== TYPES =================================================================
/**
 * The document, all that is saved (3.1): `version` is that of its schema,
 * `datasetIds` names the datasets added to it.
 */
export type Dashboard = {
  version: number
  name: string
  datasetIds: string[]
  style: StyleRecipe
  page: DashboardPage
  visuals: Visual[]
}

/** What the forms of style and page read; a dashboard has no setup. */
export type DashboardContext = {
  dashboard: Dashboard
  setup: never
  style: ResolvedStyle
}

// ===== CONSTANTS =============================================================
/** A new dashboard: an empty page in the default style. */
export const DEFAULT_DASHBOARD: Dashboard = {
  version: 1,
  name: 'Untitled dashboard',
  datasetIds: [],
  style: GRAPHITE,
  page: { background: null, spacing: { gap: 8, padding: 16 } },
  visuals: [],
}
