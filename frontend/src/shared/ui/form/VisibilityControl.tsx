import { Eye, EyeOff } from 'lucide-react'

import IconButton from '@/shared/ui/primitives/IconButton'

import type { Part } from './createParts'

type VisibilityControlProps = {
  part: Part
  size: 'sm' | 'xs'
  title: string
}

/**
 * The eye of a section or a group. Its name says what a click does, e.g.
 * "Hide border"; a single letter in front stays large, as in "Hide X axis".
 * @param props Value behind the eye, size and the name of what it hides.
 */
function VisibilityControl({ part, size, title }: VisibilityControlProps) {
  const isVisible = part.value !== false
  const name = title.replace(/^[A-Z](?=[a-z])/, (letter) =>
    letter.toLowerCase(),
  )
  return (
    <IconButton
      label={`${isVisible ? 'Hide' : 'Show'} ${name}`}
      size={size}
      variant="ghost"
      onClick={() => part.onChange(!isVisible)}
    >
      {isVisible ? <Eye size={14} /> : <EyeOff size={14} />}
    </IconButton>
  )
}

export default VisibilityControl
