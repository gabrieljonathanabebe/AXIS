import TitleGroup from '@/shared/ui/groups/TitleGroup'

import type { ObjectTitleAppearance } from './objectBase'

type TitleElementProps = {
  defaultTitle?: string
  value: ObjectTitleAppearance
  onChange: (value: ObjectTitleAppearance) => void
}

/**
 * Group of an object title: its text, how it looks and its alignment.
 * Whether the title shows is the eye in the popover header.
 */
function TitleElement({ defaultTitle, value, onChange }: TitleElementProps) {
  return (
    <TitleGroup
      alignment={{
        value: value.alignment,
        onChange: (alignment) => onChange({ ...value, alignment }),
      }}
      defaultTitle={defaultTitle}
      label="Title"
      maxFontSize={20}
      minFontSize={11}
      value={value}
      onChange={onChange}
    />
  )
}

export default TitleElement
