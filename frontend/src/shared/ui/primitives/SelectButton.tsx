import { ChevronDown } from 'lucide-react'

import Button from './Button'

import type { ComponentProps, ReactNode } from 'react'

type SelectButtonProps = {
  children: ReactNode
  isMuted?: boolean
  label: string
} & Omit<ComponentProps<'button'>, 'aria-label' | 'children'>

/**
 * Field that shows a value with a chevron and opens a menu; `label` names it
 * for screen readers.
 * @param props Shown value, whether it is muted, e.g. on Auto, name and
 *   native props.
 */
function SelectButton({
  children,
  isMuted = false,
  label,
  ...buttonProps
}: SelectButtonProps) {
  return (
    <Button
      {...buttonProps}
      aria-label={label}
      className={isMuted ? 'select-button is-muted' : 'select-button'}
    >
      <span className="select-button-value">{children}</span>
      <ChevronDown
        aria-hidden="true"
        className="select-button-chevron"
        size={12}
      />
    </Button>
  )
}

export default SelectButton
