import { DEFAULT_DASHBOARD } from '@/dashboard/dashboard'
import { DEMO_DATASET_ID } from '@/datasets/datasetsApi'
import { GRAPHITE, STYLE_RECIPES } from '@/style/styleRecipes'
import { createVisual } from '@/visuals/visual'

import type { Dashboard } from '@/dashboard/dashboard'
import type { Place } from '@/shared/blocks/place'
import type { Visual } from '@/visuals/visual'

// ===== HELPERS ===============================================================
/** Place from the numbers of a row: X, Y, width and height in cells. */
function createPlace(
  x: number,
  y: number,
  width: number,
  height: number,
): Place {
  return { position: { x, y }, size: { height, width } }
}

/** Two cards and one chart of each look, all from the demo dataset. */
function createExampleVisuals(): Visual[] {
  const datasetId = DEMO_DATASET_ID
  return [
    createVisual(
      'card',
      'singleValue',
      { datasetId, field: 'revenue' },
      createPlace(0, 0, 15, 16),
    ),
    createVisual(
      'card',
      'singleValue',
      { datasetId, field: 'customers' },
      createPlace(0, 16, 15, 16),
    ),
    createVisual(
      'chart',
      'line',
      { datasetId, encoding: { x: 'date', y: 'revenue' }, timeGrain: 'month' },
      createPlace(15, 0, 45, 32),
    ),
    createVisual(
      'chart',
      'bar',
      {
        datasetId,
        encoding: { color: 'category', x: 'country', y: 'revenue' },
      },
      createPlace(0, 32, 60, 34),
    ),
    createVisual(
      'chart',
      'donut',
      { datasetId, encoding: { x: 'category', y: 'revenue' } },
      createPlace(36, 66, 24, 38),
    ),
    createVisual(
      'chart',
      'scatter',
      {
        datasetId,
        encoding: { color: 'customers', x: 'revenue', y: 'profit' },
      },
      createPlace(0, 66, 36, 38),
    ),
  ]
}

// ===== FUNCTION ==============================================================
/**
 * Dashboard with data for trying out the canvas, until fields can be
 * picked: `?example=midnight` opens it in that style, an unknown name in
 * Graphite.
 * @param search Query of the address.
 * @returns The dashboard, or undefined when the address asks for none.
 */
export function createExampleDashboard(search: string): Dashboard | undefined {
  const styleId = new URLSearchParams(search).get('example')
  if (styleId === null) {
    return undefined
  }
  return {
    ...DEFAULT_DASHBOARD,
    datasetIds: [DEMO_DATASET_ID],
    name: 'Example',
    style: STYLE_RECIPES.find(({ id }) => id === styleId) ?? GRAPHITE,
    visuals: createExampleVisuals(),
  }
}
