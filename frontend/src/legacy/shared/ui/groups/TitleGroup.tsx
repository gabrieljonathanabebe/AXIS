import { toTitleText } from '@/legacy/shared/title'
import TextInput from '@/shared/ui/primitives/TextInput'
import Row from '../rows/Row'
import TextStyleGroup from './TextStyleGroup'

import type { PartialTextStyle } from '@/legacy/shared/textStyle'
import type { Title } from '@/legacy/shared/title'
import type { GroupHeadProps } from './Group'

// ===== TYPES =================================================================
/**
 * What a title needs: its text and how it looks, with alignment for an
 * object, without for an axis.
 */
type TitleParts = Pick<Title, 'text'> & { textStyle: PartialTextStyle }

type TitleGroupProps<TTitle extends TitleParts> = Pick<
  GroupHeadProps,
  'group' | 'visibility'
> & {
  /** Title shown while the text is empty, e.g. the name of the field. */
  defaultTitle?: string
  label: string
  maxFontSize?: number
  minFontSize?: number
  value: TTitle
  onChange: (value: TTitle) => void
}

// ===== COMPONENT =============================================================
/**
 * Title group of an axis, the color scale or an object, a variant of
 * `TextStyleGroup`: first its text, whose placeholder is the default
 * title, e.g. the name of the field, then how it looks, with alignment if
 * its text style has one. A blank text shows the default again. The eye
 * comes through `visibility`, e.g. at an axis; an object shows its title
 * by the eye in the popover header.
 * @param props Element, eye, default title, name, font bounds, title and
 *   handler.
 */
function TitleGroup<TTitle extends TitleParts>({
  defaultTitle,
  group,
  label,
  maxFontSize,
  minFontSize,
  value,
  visibility,
  onChange,
}: TitleGroupProps<TTitle>) {
  return (
    <TextStyleGroup
      group={group}
      label={label}
      maxFontSize={maxFontSize}
      minFontSize={minFontSize}
      title="Title"
      value={value.textStyle}
      visibility={visibility}
      onChange={(textStyle) => onChange({ ...value, textStyle })}
    >
      <Row>
        <TextInput
          label={label}
          placeholder={defaultTitle || 'Automatic'}
          value={value.text ?? ''}
          onValueChange={(text) => {
            onChange({ ...value, text: toTitleText(text) })
          }}
        />
      </Row>
    </TextStyleGroup>
  )
}

export default TitleGroup
