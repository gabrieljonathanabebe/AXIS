import { createContext } from 'react'

/**
 * Closes the popover around it, e.g. from the close button in the header
 * of an editor. Outside a popover it does nothing.
 */
export const ClosePopover = createContext<() => void>(() => {})

/**
 * Says that the pointer opened the popover around it by hovering. Then the
 * focus stays on the button until the pointer moves inside.
 */
export const OpenedByHover = createContext(false)
