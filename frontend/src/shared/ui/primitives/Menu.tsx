import { use } from 'react'

import Button from './Button'
import { getFocusIndex } from './getFocusIndex'
import Popover from './Popover'
import { ClosePopover } from './popoverContext'

import type { LucideIcon } from 'lucide-react'
import type { ComponentProps, KeyboardEvent } from 'react'

// ===== TYPES =================================================================
/** One action of a menu; `shortcut` is the text of its keys, e.g. "⌘D". */
export type MenuItem = {
  icon: LucideIcon
  isDisabled?: boolean
  label: string
  shortcut?: string
  onSelect: () => void
}

type MenuProps = Omit<
  ComponentProps<typeof Popover>,
  'children' | 'role' | 'onKeyDown'
> & { items: MenuItem[] }

// ===== HELPERS ===============================================================
/**
 * Moves the focus along the items with the arrow keys, Home and End.
 * @param event Key press in the menu.
 */
function handleKeyDown(event: KeyboardEvent<HTMLElement>): void {
  const buttons = [
    ...event.currentTarget.querySelectorAll<HTMLButtonElement>(
      'button:enabled',
    ),
  ]
  const index = buttons.findIndex((button) => button === event.target)
  const nextIndex = getFocusIndex(event.key, index, buttons.length, 'vertical')
  if (nextIndex !== null) {
    event.preventDefault()
    buttons[nextIndex]?.focus()
  }
}

// ===== COMPONENTS ============================================================
/** Line of a menu; the pointer moves the focus, so only one line is lit. */
function MenuRow({ item }: { item: MenuItem }) {
  const { icon: Icon, isDisabled, label, shortcut, onSelect } = item
  const close = use(ClosePopover)
  return (
    <Button
      disabled={isDisabled}
      kind="row"
      role="menuitem"
      tabIndex={-1}
      onClick={() => {
        close()
        onSelect()
      }}
      onPointerMove={(event) => event.currentTarget.focus()}
    >
      <Icon aria-hidden="true" size={14} />
      <span className="menu-label">{label}</span>
      {shortcut ? <kbd className="menu-shortcut">{shortcut}</kbd> : null}
    </Button>
  )
}

/**
 * Popover with actions, e.g. what can be done with a visual. It is no
 * select: a click runs something and chooses no value. The menu closes
 * first, so what the action brings about can take the focus.
 * @param props Actions, and what a popover needs besides its content.
 */
function Menu({ items, ...popoverProps }: MenuProps) {
  return (
    <Popover {...popoverProps} role="menu" onKeyDown={handleKeyDown}>
      <div className="menu">
        {items.map((item) => (
          <MenuRow item={item} key={item.label} />
        ))}
      </div>
    </Popover>
  )
}

export default Menu
