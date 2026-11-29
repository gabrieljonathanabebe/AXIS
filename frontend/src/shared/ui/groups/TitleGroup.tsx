import TextInput from '../primitives/TextInput'
import Row from '../rows/Row'
import TextGroup from './TextGroup'

import type { TextStyle } from '@/shared/textStyle'
import type { GroupHeadProps } from './Group'
import type { TextAlignment } from './TextGroup'

// ===== TYPES =================================================================
/** What a title needs: its text and how it looks, e.g. of an axis. */
type TitleParts = {
  text: string
  textStyle: TextStyle
}

type TitleGroupProps<TTitle extends TitleParts> = Pick<
  GroupHeadProps,
  'group' | 'visibility'
> & {
  alignment?: TextAlignment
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
 * `TextGroup`: first its text, whose placeholder is the default title, e.g.
 * the name of the field, then how it looks. An empty text shows the
 * default again. The eye comes through `visibility`, e.g. at an axis; an
 * object shows its title by the eye in the popover header.
 * @param props Element, eye, alignment, default title, name, font bounds,
 *   title and handler.
 */
function TitleGroup<TTitle extends TitleParts>({
  alignment,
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
    <TextGroup
      alignment={alignment}
      group={group}
      label={label}
      maxFontSize={maxFontSize}
      minFontSize={minFontSize}
      title="Title"
      value={value.textStyle}
      visibility={visibility}
      onChange={(textStyle) => onChange({ ...value, textStyle })}
    >
      <Row layout="wide">
        <TextInput
          label={label}
          placeholder={defaultTitle || 'Automatic'}
          value={value.text}
          onValueChange={(text) => onChange({ ...value, text })}
        />
      </Row>
    </TextGroup>
  )
}

export default TitleGroup
