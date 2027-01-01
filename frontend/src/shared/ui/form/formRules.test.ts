import { List } from 'lucide-react'
import { describe, expect, test } from 'vitest'

import { LetterX, LetterY } from '@/shared/pathIcons'
import { getGroupFormIssues, getSectionFormIssues } from './formRules'

import type { GroupForm } from './Group'
import type { SectionForm } from './Section'

// ===== EXAMPLES ==============================================================
type Line = {
  dash: { gap: number; length: number }
  opacity: number
  visible: boolean
  width: number
}

type Effect = { visible: boolean } & (
  { blur: number; kind: 'glow' } | { kind: 'shadow'; offset: number }
)

type Legend = {
  lines: Line[]
  position: { x: number; y: number }
  size: { height: number; width: number }
  visible: boolean
}

const LINE: Line = {
  dash: { gap: 2, length: 4 },
  opacity: 1,
  visible: true,
  width: 1,
}

const LEGEND: Legend = {
  lines: [LINE],
  position: { x: 0, y: 0 },
  size: { height: 1, width: 1 },
  visible: true,
}

const LINE_GROUP_FORM = {
  controls: {
    dash: {
      form: {
        controls: {
          gap: { kind: 'number', label: 'Gap' },
          length: { kind: 'number', label: 'Length' },
        },
        rows: [['length', 'gap']],
      },
      kind: 'group',
    },
    opacity: { kind: 'number', label: 'Opacity' },
    width: { kind: 'number', label: 'Width' },
  },
  eye: 'visible',
  rows: [['width', 'opacity'], ['dash']],
} satisfies GroupForm<Line>

const EFFECT_GROUP_FORM = {
  by: 'kind',
  createVariant: (kind, { visible }) =>
    kind === 'glow' ? { blur: 1, kind, visible } : { kind, offset: 1, visible },
  eye: 'visible',
  switch: {
    kind: 'segmented',
    label: 'Type',
    options: [
      { label: 'Glow', value: 'glow' },
      { label: 'Shadow', value: 'shadow' },
    ],
  },
  variants: {
    glow: {
      controls: { blur: { kind: 'number', label: 'Blur' } },
      rows: [['blur']],
    },
    shadow: {
      controls: { offset: { kind: 'number', label: 'Offset' } },
      rows: [['offset']],
    },
  },
} satisfies GroupForm<Effect>

const LAYOUT_ENTRY = {
  form: {
    controls: {
      position: {
        form: {
          controls: {
            x: { icon: LetterX, kind: 'number', label: 'X position' },
            y: { icon: LetterY, kind: 'number', label: 'Y position' },
          },
          rows: [{ keys: ['x', 'y'], label: 'Position' }],
        },
        kind: 'group',
      },
      size: {
        form: {
          controls: {
            height: { kind: 'number', label: 'Height' },
            width: { kind: 'number', label: 'Width' },
          },
          rows: [['width', 'height']],
        },
        kind: 'group',
      },
    },
    rows: [['position'], ['size']],
  },
  title: 'Layout',
} satisfies SectionForm<Legend>['groups'][number]

const LINES_ENTRY = {
  form: {
    controls: {
      lines: {
        createItem: () => LINE,
        form: LINE_GROUP_FORM,
        getSummary: () => ({ label: 'Line' }),
        kind: 'list',
        label: 'Lines',
        show: 'popover',
      },
    },
    rows: [['lines']],
  },
  title: 'Lines',
} satisfies SectionForm<Legend>['groups'][number]

const LEGEND_SECTION_FORM = {
  eye: 'visible',
  groups: [LAYOUT_ENTRY, LINES_ENTRY],
  icon: List,
  key: 'legend',
  title: 'Legend',
} satisfies SectionForm<Legend>

// ===== TESTS =================================================================
describe('getGroupFormIssues', () => {
  test('accepts a sound form, also with variants', () => {
    expect(getGroupFormIssues(LINE_GROUP_FORM, LINE)).toEqual([])
    expect(
      getGroupFormIssues(EFFECT_GROUP_FORM, {
        blur: 4,
        kind: 'glow',
        visible: true,
      }),
    ).toEqual([])
  })

  test('finds a key without a control', () => {
    const value = { ...LINE, cap: 'round' }
    expect(getGroupFormIssues(LINE_GROUP_FORM, value)).toEqual([
      '"cap": 0 times in form, expected 1',
    ])
  })

  test('finds a control that stands in two rows or in none', () => {
    const form = { ...LINE_GROUP_FORM, rows: [['width', 'width'], ['dash']] }
    expect(getGroupFormIssues(form, LINE)).toEqual([
      '"opacity": 0 times in rows, expected 1',
      '"width": 2 times in rows, expected 1',
    ])
  })

  test('finds an inner block and a hideable control in a pair', () => {
    const form = {
      ...LINE_GROUP_FORM,
      controls: {
        ...LINE_GROUP_FORM.controls,
        width: { kind: 'number', when: () => true },
      },
      rows: [['width', 'dash'], ['opacity']],
    }
    expect(getGroupFormIssues(form, LINE)).toEqual([
      '"width": must stand alone in its row',
      '"dash": must stand alone in its row',
    ])
  })

  test('finds a field without an icon under a row label', () => {
    const form = {
      controls: {
        x: { icon: LetterX, kind: 'number', label: 'X position' },
        y: { kind: 'number', label: 'Y position' },
      },
      rows: [{ keys: ['x', 'y'], label: 'Position' }],
    }
    expect(getGroupFormIssues(form, { x: 0, y: 0 })).toEqual([
      '"y": needs an icon under the row label',
    ])
  })

  test('takes the icons of all options for the icon of a field', () => {
    const options = [{ icon: LetterX, value: 'x' }, { value: 'y' }]
    const form = {
      controls: {
        x: { kind: 'segmented', options: options.slice(0, 1) },
        y: { kind: 'segmented', options },
      },
      rows: [{ keys: ['x', 'y'], label: 'Position' }],
    }
    expect(getGroupFormIssues(form, { x: 'x', y: 'y' })).toEqual([
      '"y": needs an icon under the row label',
    ])
  })

  test('names the inner block of an issue', () => {
    const value = { ...LINE, dash: { ...LINE.dash, offset: 0 } }
    expect(getGroupFormIssues(LINE_GROUP_FORM, value)).toEqual([
      'dash > "offset": 0 times in form, expected 1',
    ])
  })

  test('finds a variant the switch leaves out', () => {
    const form = {
      ...EFFECT_GROUP_FORM,
      switch: { options: [{ value: 'glow' }] },
    }
    const value = { kind: 'shadow', offset: 1, visible: true }
    expect(getGroupFormIssues(form, value)).toEqual([
      '"shadow": 0 times in switch, expected 1',
    ])
  })
})

describe('getSectionFormIssues', () => {
  test('accepts a sound form, also for an empty list', () => {
    expect(getSectionFormIssues(LEGEND_SECTION_FORM, LEGEND)).toEqual([])
    expect(
      getSectionFormIssues(LEGEND_SECTION_FORM, { ...LEGEND, lines: [] }),
    ).toEqual([])
  })

  test('finds a key that two groups edit', () => {
    const form = {
      ...LEGEND_SECTION_FORM,
      groups: [LAYOUT_ENTRY, LINES_ENTRY, LINES_ENTRY],
    }
    expect(getSectionFormIssues(form, LEGEND)).toEqual([
      '"lines": 2 times in section, expected 1',
    ])
  })

  test('finds Layout keys in another order or group', () => {
    const { form } = LAYOUT_ENTRY
    const swapped = {
      form: { ...form, rows: [['size'], ['position']] },
      title: 'Layout',
    }
    const renamed = { form, title: 'Place' }
    expect(
      getSectionFormIssues(
        { eye: 'visible', groups: [swapped, LINES_ENTRY] },
        LEGEND,
      ),
    ).toEqual([
      'Layout > size, position: expected only position, anchor, size, spacing, in order',
    ])
    expect(
      getSectionFormIssues(
        { eye: 'visible', groups: [renamed, LINES_ENTRY] },
        LEGEND,
      ),
    ).toEqual([
      'Place > "position": belongs in Layout',
      'Place > "size": belongs in Layout',
    ])
  })

  test('checks the entries of a list', () => {
    const value = { ...LEGEND, lines: [{ ...LINE, cap: 'round' }] }
    expect(getSectionFormIssues(LEGEND_SECTION_FORM, value)).toEqual([
      'Lines > lines > "cap": 0 times in form, expected 1',
    ])
  })
})
