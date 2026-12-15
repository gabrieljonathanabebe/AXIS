import { ALargeSmall } from 'lucide-react'

import { SOLID_PAINT_OPTIONS } from '@/legacy/shared/paint'
import { getTextFaceCss } from '@/legacy/shared/textStyle'
import PaintEditor from '../containers/PaintEditor'
import NumberControl from '../controls/NumberControl'
import PaintControl from '../controls/PaintControl'
import SegmentedControl from '../controls/SegmentedControl'
import SelectControl from '../controls/SelectControl'
import Row from '../rows/Row'
import { ALIGNMENT_OPTIONS } from './alignmentOptions'
import { createParts } from './createParts'
import {
  FONT_FACE_OPTIONS,
  fromFontFaceKey,
  toFontFaceKey,
} from './fontFaceOptions'
import Group from './Group'
import { toSolidPaintPart } from './paintParts'

import type { ReactNode } from 'react'
import type { PartialTextStyle } from '@/legacy/shared/textStyle'
import type { GroupHeadProps } from './Group'

// ===== TYPES =================================================================
type TextStyleGroupProps<TStyle extends PartialTextStyle> = GroupHeadProps & {
  /** Rows before the text rows, e.g. the text of an axis title. */
  children?: ReactNode
  label: string
  maxFontSize?: number
  minFontSize?: number
  value: TStyle
  onChange: (value: TStyle) => void
}

// ===== COMPONENT =============================================================
/**
 * Text style group: face and size, then color and, if the text style has
 * one, its alignment, e.g. of a title. The face sets weight and slant in
 * one select, each option in its own face, e.g. "Bold Italic". Rows of
 * its own come first as `children`, e.g. the text of an axis title;
 * `title` names a text other than the element's own, e.g. "Selection"
 * below a card value.
 * @param props Heading, rows before, text style and its bounds.
 */
function TextStyleGroup<TStyle extends PartialTextStyle>({
  children,
  group,
  label,
  maxFontSize = 28,
  minFontSize = 9,
  title = 'Text',
  value,
  visibility,
  onChange,
}: TextStyleGroupProps<TStyle>) {
  const color = toSolidPaintPart(
    createParts({ label, value, onChange })('color'),
  )
  return (
    <Group group={group} title={title} visibility={visibility}>
      {children}
      <Row>
        <SelectControl
          label={`${label} font face`}
          options={FONT_FACE_OPTIONS}
          value={toFontFaceKey(value)}
          renderOption={(option) => (
            <span style={getTextFaceCss(fromFontFaceKey(option.value))}>
              {option.label}
            </span>
          )}
          onChange={(face) => onChange({ ...value, ...fromFontFaceKey(face) })}
        />
        <NumberControl
          icon={<ALargeSmall size={14} />}
          label={`${label} font size`}
          max={maxFontSize}
          min={minFontSize}
          unit="px"
          value={value.fontSize}
          onValueChange={(fontSize) => onChange({ ...value, fontSize })}
        />
      </Row>
      <Row>
        <PaintControl {...color}>
          <PaintEditor {...color} options={SOLID_PAINT_OPTIONS} />
        </PaintControl>
        {value.textAlign !== undefined ? (
          <SegmentedControl
            iconOnly
            label={`${label} alignment`}
            options={ALIGNMENT_OPTIONS}
            value={value.textAlign}
            onValueChange={(textAlign) => onChange({ ...value, textAlign })}
          />
        ) : null}
      </Row>
    </Group>
  )
}

export default TextStyleGroup
