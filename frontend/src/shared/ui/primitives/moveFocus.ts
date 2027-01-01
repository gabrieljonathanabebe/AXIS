import { getFocusIndex } from './getFocusIndex'

import type { KeyboardEvent } from 'react'

/**
 * Moves the focus along the buttons of a menu with the arrow keys, Home and
 * End. A key that a submenu has already taken is left alone.
 * @param event Key press in the menu.
 */
export function moveFocus(event: KeyboardEvent<HTMLElement>): void {
  if (event.defaultPrevented) {
    return
  }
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
