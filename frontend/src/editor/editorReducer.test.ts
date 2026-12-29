import { expect, test } from 'vitest'

import { createVisual } from '@/visuals/visual'
import { editorReducer, initialEditorState } from './editorReducer'

import type { DataSelection } from '@/queries/selection/dataSelection'
import type { EditorAction, EditorState } from './editorReducer'

// ===== EXAMPLES ==============================================================
const SIZE = { height: 42, width: 30 }

/** Three visuals side by side, in reading order. */
const [FIRST, SECOND, THIRD] = [0, 30, 60].map((x) => {
  return createVisual('chart', 'bar', {}, { position: { x, y: 0 }, size: SIZE })
})

const SELECTION: DataSelection = {
  filters: [{ field: 'country', kind: 'values', values: ['France'] }],
  sourceVisualId: SECOND.id,
}

/** The second visual is active and the source of the data selection. */
const STATE: EditorState = {
  activeVisualId: SECOND.id,
  dashboard: {
    ...initialEditorState.dashboard,
    visuals: [FIRST, SECOND, THIRD],
  },
  selection: SELECTION,
}

// ===== TESTS =================================================================
test('makes an added visual active', () => {
  const next = editorReducer(initialEditorState, {
    type: 'visual/add',
    visual: FIRST,
  })
  expect(next.dashboard.visuals).toEqual([FIRST])
  expect(next.activeVisualId).toBe(FIRST.id)
})

test('hands over to the neighbor when the active visual is removed', () => {
  const next = editorReducer(STATE, { type: 'visual/remove', id: SECOND.id })
  expect(next.dashboard.visuals).toEqual([FIRST, THIRD])
  expect(next.activeVisualId).toBe(THIRD.id)
  expect(next.selection).toBeNull()
})

test('keeps the session when another visual is removed', () => {
  const next = editorReducer(STATE, { type: 'visual/remove', id: FIRST.id })
  expect(next.activeVisualId).toBe(SECOND.id)
  expect(next.selection).toBe(SELECTION)
})

test('changes the session and keeps the document', () => {
  const inactive = editorReducer(STATE, { type: 'activeVisual/set', id: null })
  expect(inactive).toEqual({ ...STATE, activeVisualId: null })
  const cleared = editorReducer(STATE, {
    type: 'selection/set',
    selection: null,
  })
  expect(cleared).toEqual({ ...STATE, selection: null })
  expect(cleared.dashboard).toBe(STATE.dashboard)
})

test.each<[string, EditorAction]>([
  ['an unknown active visual', { type: 'activeVisual/set', id: 'unknown' }],
  ['an unknown removed visual', { type: 'visual/remove', id: 'unknown' }],
  [
    'an unknown source of a selection',
    {
      type: 'selection/set',
      selection: { ...SELECTION, sourceVisualId: 'unknown' },
    },
  ],
  ['the visual already active', { type: 'activeVisual/set', id: SECOND.id }],
  [
    'the same selection again',
    { type: 'selection/set', selection: structuredClone(SELECTION) },
  ],
  [
    'the same name again',
    {
      type: 'dashboard/update',
      patch: { name: initialEditorState.dashboard.name },
    },
  ],
])('gives back the same state for %s', (_case, action) => {
  expect(editorReducer(STATE, action)).toBe(STATE)
})
