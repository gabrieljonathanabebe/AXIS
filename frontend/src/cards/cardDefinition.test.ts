import { expect, test } from 'vitest'

import {
  cardDefinition,
  DEFAULT_CARD_APPEARANCE,
  DEFAULT_CARD_DATA,
} from './cardDefinition'

test('edits every key of data exactly once', () => {
  const edited = [
    'datasetId', // changes only by dropping a field (10.3)
    'field', // the field slot, through setField
    ...Object.keys(cardDefinition.slotSettings),
  ]
  expect(cardDefinition.setup).toEqual([])
  expect(edited.toSorted()).toEqual(Object.keys(DEFAULT_CARD_DATA).toSorted())
})

test('has one section per part of the look, in its order', () => {
  expect(cardDefinition.sections.map(({ key }) => key)).toEqual(
    Object.keys(DEFAULT_CARD_APPEARANCE),
  )
})
