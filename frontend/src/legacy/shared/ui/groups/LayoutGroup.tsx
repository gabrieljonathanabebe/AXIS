import { Fullscreen, Space } from 'lucide-react'

import Row from '../rows/Row'
import Group from './Group'
import { renderNumberFields } from './numberFields'

import type { Layout, PartialLayout } from '@/legacy/shared/layout'
import type { NumberUnit } from '@/shared/ui/controls/numberUnits'
import type { NumberBounds } from '@/shared/ui/primitives/inputDraft'
import type { GroupHeadProps } from './Group'
import type { NumberField } from './numberFields'

// ===== TYPES =================================================================
type LayoutGroupProps<TLayout extends PartialLayout> = GroupHeadProps & {
  /** Bounds of single fields, e.g. W | H inside the grid. */
  bounds?: Partial<Record<keyof Layout, NumberBounds>>
  label: string
  /** Unit of the element for W | H, e.g. px; grid cells have none. */
  unit?: NumberUnit
  value?: TLayout
  onChange?: (value: TLayout) => void
}

// ===== CONSTANTS =============================================================
/**
 * Every field of `Layout` and how it shows; a new field in the type is a
 * type error here until it gets its control. W | H have no unit of their
 * own, they take the one of the element.
 */
const layoutFields = {
  gap: {
    icon: <Space size={14} />,
    max: 48,
    min: 0,
    name: 'gap',
    step: 2,
    unit: 'px',
  },
  height: { icon: 'H', name: 'height', step: 1 },
  padding: {
    icon: <Fullscreen size={14} />,
    max: 64,
    min: 0,
    name: 'padding',
    step: 2,
    unit: 'px',
  },
  width: { icon: 'W', name: 'width', step: 1 },
} satisfies Record<keyof Layout, NumberField>

/** Rows of the group in their fixed order: size, then spacing. */
const layoutRows: (keyof Layout)[][] = [
  ['width', 'height'],
  ['gap', 'padding'],
]

// ===== COMPONENT =============================================================
/**
 * Layout group: how large an element is and how it spaces its content, in
 * a fixed order: W | H, then gap | padding. Shows only the fields the
 * layout has, e.g. only gap and padding for a legend; the caller adds
 * bounds and the unit of the element, e.g. px of a color scale.
 * @param props Heading, bounds, name, unit, layout and handler.
 */
function LayoutGroup<TLayout extends PartialLayout>({
  bounds = {},
  group,
  label,
  title = 'Layout',
  unit,
  value,
  visibility,
  onChange,
}: LayoutGroupProps<TLayout>) {
  /**
   * Saves a changed part of the layout, e.g. its gap.
   * @param patch Changed fields of the layout.
   */
  function changeLayout(patch: PartialLayout): void {
    if (value && onChange) {
      onChange({ ...value, ...patch })
    }
  }

  return (
    <Group group={group} title={title} visibility={visibility}>
      {layoutRows.map((keys) => {
        const controls = renderNumberFields({
          bounds,
          fields: layoutFields,
          keys,
          label,
          unit,
          value,
          onChange: changeLayout,
        })
        return controls.length > 0 ? (
          <Row key={keys.join('-')}>{controls}</Row>
        ) : null
      })}
    </Group>
  )
}

export default LayoutGroup
