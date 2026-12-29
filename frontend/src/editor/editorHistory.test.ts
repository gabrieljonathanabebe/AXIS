import { expect, test } from 'vitest'

import { createVisual } from '@/visuals/visual'
import { editorHistoryReducer, initialEditorHistory } from './editorHistory'
import { initialEditorState } from './editorReducer'

import type { VisualPatch } from '@/visuals/definition/visualDefinition'
import type { Visual } from '@/visuals/visual'
import type { EditorHistoryState } from './editorHistory'
import type { EditorAction } from './editorReducer'

// ===== EXAMPLES ==============================================================
const PLACE = {
  position: { x: 0, y: 0 },
  size: { height: 42, width: 30 },
}

const CHART = createVisual('chart', 'bar', {}, PLACE)
const CARD = createVisual('card', 'singleValue', {}, PLACE)

/** Two visuals on the page and nothing to undo. */
const HISTORY: EditorHistoryState = {
  ...initialEditorHistory,
  present: {
    ...initialEditorState,
    activeVisualId: CHART.id,
    dashboard: { ...initialEditorState.dashboard, visuals: [CHART, CARD] },
  },
}

const RENAME = rename('Sales')

// ===== HELPERS ===============================================================
/** Change of the dashboard name. */
function rename(name: string): EditorAction {
  return { type: 'dashboard/update', patch: { name } }
}

/** Change of a visual, the chart unless another one is given. */
function update(patch: VisualPatch<Visual>, { id } = CHART): EditorAction {
  return { type: 'visual/update', id, patch }
}

/** Applies single changes one after another, `interval` ms apart. */
function apply(
  history: EditorHistoryState,
  actions: EditorAction[],
  interval = 100,
): EditorHistoryState {
  return actions.reduce((current, action, index) => {
    return editorHistoryReducer(current, {
      type: 'history/apply',
      actions: [action],
      timestamp: 1000 + index * interval,
    })
  }, history)
}

/** Goes one step back. */
function undo(history: EditorHistoryState): EditorHistoryState {
  return editorHistoryReducer(history, { type: 'history/undo' })
}

/** Goes one undone step forward. */
function redo(history: EditorHistoryState): EditorHistoryState {
  return editorHistoryReducer(history, { type: 'history/redo' })
}

// ===== TESTS =================================================================
test.each<[string, EditorAction[]]>([
  ['the name', [rename('Sa'), RENAME]],
  [
    'a position',
    [
      update({ container: { position: { x: 1, y: 0 } } }),
      update({ container: { position: { x: 2, y: 0 } } }),
    ],
  ],
  [
    'a title',
    [update({ title: { text: 'A' } }), update({ title: { text: 'B' } })],
  ],
])('joins quick changes of %s into one step', (_part, actions) => {
  expect(apply(HISTORY, actions).past).toHaveLength(1)
  expect(apply(HISTORY, actions, 500).past).toHaveLength(2)
})

test.each<[string, EditorAction[]]>([
  [
    'two keys of a part',
    [
      update({ container: { position: { x: 1, y: 0 } } }),
      update({ container: { size: { height: 50, width: 30 } } }),
    ],
  ],
  [
    'two visuals',
    [update({ title: { text: 'A' } }), update({ title: { text: 'A' } }, CARD)],
  ],
  ['the type', [update({ type: 'line' }), update({ type: 'scatter' })]],
  [
    'data with a title',
    [
      update({ data: { datasetId: 'a' }, title: { text: 'A' } }),
      update({ data: { datasetId: 'b' }, title: { text: 'B' } }),
    ],
  ],
])('keeps quick changes of %s as steps of their own', (_part, actions) => {
  expect(apply(HISTORY, actions).past).toHaveLength(2)
})

test('makes one step of a batch', () => {
  const next = editorHistoryReducer(HISTORY, {
    type: 'history/apply',
    actions: [
      RENAME,
      { type: 'visual/remove', id: CHART.id },
      { type: 'visual/remove', id: CARD.id },
    ],
    timestamp: 1000,
  })
  expect(next.past).toHaveLength(1)
  expect(undo(next).present).toEqual(HISTORY.present)
})

test('goes back and forward, with the active visual', () => {
  const removed = apply(HISTORY, [{ type: 'visual/remove', id: CHART.id }])
  expect(removed.present.activeVisualId).toBe(CARD.id)
  const undone = undo(removed)
  expect(undone.present).toEqual(HISTORY.present)
  expect(redo(undone).present).toEqual(removed.present)
})

test('starts a new step after undo, however quick', () => {
  const undone = undo(apply(HISTORY, [RENAME]))
  const next = apply(undone, [rename('Costs')])
  expect(next.past).toHaveLength(1)
  expect(next.future).toEqual([])
})

test('makes no step of the session and keeps redo', () => {
  const undone = undo(apply(HISTORY, [RENAME]))
  const next = apply(undone, [
    { type: 'activeVisual/set', id: CARD.id },
    {
      type: 'selection/set',
      selection: { filters: [], sourceVisualId: CARD.id },
    },
  ])
  expect(next.present.activeVisualId).toBe(CARD.id)
  expect(next.past).toEqual([])
  expect(next.future).toHaveLength(1)
})

test('clears a selection whose visual is gone after undo', () => {
  const visual = createVisual('chart', 'bar', {}, PLACE)
  const selection = { filters: [], sourceVisualId: visual.id }
  const added = apply(HISTORY, [
    { type: 'visual/add', visual },
    { type: 'selection/set', selection },
  ])
  expect(added.present.selection).toEqual(selection)
  expect(undo(added).present.selection).toBeNull()
})

test('gives back the same history when nothing changes', () => {
  const name = HISTORY.present.dashboard.name
  expect(apply(HISTORY, [rename(name)])).toBe(HISTORY)
  expect(undo(HISTORY)).toBe(HISTORY)
  expect(redo(HISTORY)).toBe(HISTORY)
})
