import { expect, test } from 'vitest'

import { DEFAULT_CARD_APPEARANCE } from '@/cards/cardDefinition'
import { getSectionFormIssues } from '@/shared/ui/form/formRules'
import { VALUE_SECTION_FORM } from './value'

test('the value section edits each key once', () => {
  expect(
    getSectionFormIssues(VALUE_SECTION_FORM, DEFAULT_CARD_APPEARANCE.value),
  ).toEqual([])
})
