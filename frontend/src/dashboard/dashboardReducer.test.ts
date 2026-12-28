import { expect, test } from 'vitest'

import { getVisualDefinition } from '@/visuals/registry'
import { createVisual } from '@/visuals/visual'
import { DEFAULT_DASHBOARD } from './dashboard'
import { dashboardReducer } from './dashboardReducer'

import type { DataField } from '@/datasets/types'
import type { Place } from '@/shared/blocks/place'
import type { VisualPatch } from '@/visuals/definition/visualDefinition'
import type { Visual } from '@/visuals/visual'
import type { Dashboard } from './dashboard'

// ===== EXAMPLES ==============================================================
const PLACE: Place = {
  position: { x: 0, y: 0 },
  size: { height: 42, width: 30 },
}

const COUNTRY: DataField = {
  name: 'country',
  native_grain: null,
  physical_type: 'string',
  semantic_role: 'dimension',
}

const CHART = createVisual(
  'chart',
  'bar',
  { encoding: { x: 'country' } },
  PLACE,
)
const CARD = createVisual('card', 'singleValue', {}, PLACE)

const DASHBOARD: Dashboard = { ...DEFAULT_DASHBOARD, visuals: [CHART, CARD] }

// ===== HELPERS ===============================================================
/** Applies a patch to the chart of the dashboard. */
function updateChart(patch: VisualPatch<Visual>): Dashboard {
  return dashboardReducer(DASHBOARD, {
    type: 'visual/update',
    id: CHART.id,
    patch,
  })
}

// ===== TESTS =================================================================
test.each<[string, VisualPatch<Visual>]>([
  ['container', { container: { position: { x: 5, y: 3 } } }],
  ['title', { title: { text: 'Revenue' } }],
])('a new %s keeps data and appearance the same objects', (_part, patch) => {
  const next = updateChart(patch)
  const [chart, card] = next.visuals
  expect(next).not.toBe(DASHBOARD)
  expect(chart).toMatchObject(patch)
  expect(chart.data).toBe(CHART.data)
  expect(chart.appearance).toBe(CHART.appearance)
  expect(card).toBe(CARD)
})

test('gives back the same dashboard when nothing changes', () => {
  const { setField } = getVisualDefinition('chart')
  expect(updateChart(setField(CHART, 'x', COUNTRY))).toBe(DASHBOARD)
  expect(updateChart(structuredClone(CHART))).toBe(DASHBOARD)
  const { name, page, style } = structuredClone(DASHBOARD)
  const patch = { name, page, style }
  const same = dashboardReducer(DASHBOARD, { type: 'dashboard/update', patch })
  expect(same).toBe(DASHBOARD)
})

test('gives back the same dashboard for an unknown visual', () => {
  const id = 'unknown'
  const patch = { title: { text: 'Revenue' } }
  expect(dashboardReducer(DASHBOARD, { type: 'visual/remove', id })).toBe(
    DASHBOARD,
  )
  expect(
    dashboardReducer(DASHBOARD, { type: 'visual/update', id, patch }),
  ).toBe(DASHBOARD)
})

test('takes a field out of its slot', () => {
  const { setField } = getVisualDefinition('chart')
  const [chart] = updateChart(setField(CHART, 'x', null)).visuals
  expect(chart.data).toEqual({ ...CHART.data, encoding: {} })
})

test('adds and removes a visual', () => {
  const added = dashboardReducer(DEFAULT_DASHBOARD, {
    type: 'visual/add',
    visual: CHART,
  })
  expect(added.visuals).toEqual([CHART])
  const removed = dashboardReducer(DASHBOARD, {
    type: 'visual/remove',
    id: CHART.id,
  })
  expect(removed.visuals).toEqual([CARD])
})

test('changes the page and keeps the visuals', () => {
  const page = { background: null, spacing: { gap: 12, padding: 16 } }
  const patch = { page }
  const next = dashboardReducer(DASHBOARD, { type: 'dashboard/update', patch })
  expect(next).toEqual({ ...DASHBOARD, page })
  expect(next.visuals).toBe(DASHBOARD.visuals)
})
