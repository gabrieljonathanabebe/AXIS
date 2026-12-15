import { Equal } from 'lucide-react'

import { STROKE_PAINT_OPTIONS } from '@/legacy/shared/paint'
import NumberControl from '../controls/NumberControl'
import SegmentedControl from '../controls/SegmentedControl'
import PaintRow from '../rows/PaintRow'
import Row from '../rows/Row'
import Group from './Group'

import type { PaintOptions } from '@/legacy/shared/paint'
import type { LineStyle, StrokeStyle } from '@/legacy/shared/strokeStyle'
import type { GroupHeadProps } from './Group'

// ===== TYPES =================================================================
type StrokeGroupProps<TStroke extends StrokeStyle> = GroupHeadProps & {
  label: string
  maxWidth?: number
  minWidth?: number
  options?: PaintOptions
  /** What the stroke is, e.g. "Border" or "Gridlines". */
  title: string
  value: TStroke
  onChange: (value: TStroke) => void
}

// ===== CONSTANTS =============================================================
const lineStyleOptions = [
  { label: 'Solid', value: 'solid' },
  { label: 'Dashed', value: 'dashed' },
  { label: 'Dotted', value: 'dotted' },
] satisfies { label: string; value: LineStyle }[]

// ===== COMPONENT =============================================================
/**
 * Group of one stroke, e.g. a border, the gridlines of an axis or the line
 * of a line chart: first the row of its paint (`PaintRow`) with color and
 * opacity, its type behind the swatch, then width and line style.
 * `options` say which colors and types the stroke allows, by default own
 * colors, solid or linear. An eye comes only through `visibility`; a
 * shown stroke is at least 1 px.
 * @param props Heading, stroke, its bounds, allowed paints and handler.
 */
function StrokeGroup<TStroke extends StrokeStyle>({
  group,
  label,
  maxWidth = 8,
  minWidth = 1,
  options = STROKE_PAINT_OPTIONS,
  title,
  value,
  visibility,
  onChange,
}: StrokeGroupProps<TStroke>) {
  return (
    <Group group={group} title={title} visibility={visibility}>
      <PaintRow
        label={label}
        options={options}
        value={value}
        onChange={onChange}
      />
      <Row>
        <NumberControl
          icon={<Equal size={14} />}
          label={`${label} width`}
          max={maxWidth}
          min={minWidth}
          unit="px"
          value={value.width}
          onValueChange={(width) => onChange({ ...value, width })}
        />
        <SegmentedControl
          label={`${label} line style`}
          options={lineStyleOptions}
          renderOption={(option) => (
            <span
              aria-hidden="true"
              className="line-style-preview"
              style={{ borderTopStyle: option.value }}
            />
          )}
          value={value.lineStyle}
          onValueChange={(lineStyle) => onChange({ ...value, lineStyle })}
        />
      </Row>
    </Group>
  )
}

export default StrokeGroup
