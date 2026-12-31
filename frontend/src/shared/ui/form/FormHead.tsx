import { Eye, EyeOff } from 'lucide-react'

import IconButton from '@/shared/ui/primitives/IconButton'

import type { Part } from './createParts'

type FormHeadProps = {
  eye?: Part
  level: 'group' | 'section'
  title: string
}

/**
 * Head of a section or a group: its name and, if it can be hidden, its
 * eye. The name of the eye says what a click does, e.g. "Hide border".
 * @param props Name, level and the value behind the eye.
 */
function FormHead({ eye, level, title }: FormHeadProps) {
  const isVisible = eye?.value !== false
  const Title = level === 'section' ? 'h2' : 'h3'
  return (
    <div className={`form-head form-head-${level}`}>
      <Title className="form-head-title">{title}</Title>
      {eye ? (
        <IconButton
          label={`${isVisible ? 'Hide' : 'Show'} ${title.toLowerCase()}`}
          size="xs"
          variant="ghost"
          onClick={() => eye.onChange(!isVisible)}
        >
          {isVisible ? <Eye size={14} /> : <EyeOff size={14} />}
        </IconButton>
      ) : null}
    </div>
  )
}

export default FormHead
