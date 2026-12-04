import TitleGroup from '@/shared/ui/groups/TitleGroup'

import type { Title } from '@/shared/title'

type TitleElementProps = {
  defaultTitle?: string
  value: Title
  onChange: (value: Title) => void
}

/**
 * Group of an object title: its text, how it looks and its alignment.
 * Whether the title shows is the eye in the popover header.
 */
function TitleElement({ defaultTitle, value, onChange }: TitleElementProps) {
  return (
    <TitleGroup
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
