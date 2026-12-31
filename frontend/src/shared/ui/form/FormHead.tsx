import VisibilityControl from './VisibilityControl'

import type { Part } from './createParts'

type FormHeadProps = { eye?: Part; title: string }

/**
 * Head of a group: its name and, if it can be hidden, its eye.
 * @param props Name and the value behind the eye.
 */
function FormHead({ eye, title }: FormHeadProps) {
  return (
    <div className="form-head">
      <h2 className="form-head-title">{title}</h2>
      {eye ? <VisibilityControl part={eye} size="xs" title={title} /> : null}
    </div>
  )
}

export default FormHead
