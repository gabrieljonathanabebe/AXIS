import {
  autoUpdate,
  flip,
  FloatingFocusManager,
  FloatingPortal,
  offset,
  shift,
  useDismiss,
  useFloating,
  useInteractions,
  useRole,
} from '@floating-ui/react'
import { useState } from 'react'

import { ClosePopover } from './popoverContext'

import type { Placement } from '@floating-ui/react'
import type { ReactNode, RefCallback } from 'react'

// ===== TYPES =================================================================
/** What the button that opens a popover needs; spread it onto the button. */
export type PopoverTriggerProps = {
  'aria-expanded': boolean
  'aria-haspopup': 'dialog'
  ref: RefCallback<HTMLButtonElement>
  onClick: () => void
}

type PopoverProps = {
  children: ReactNode
  label: string
  placement?: Placement
  renderTrigger: (props: PopoverTriggerProps) => ReactNode
}

// ===== CONSTANTS =============================================================
/** Room between the popover and its trigger, in pixels. */
const TRIGGER_GAP = 8

/** Room it keeps to the edge of the window, in pixels. */
const WINDOW_PADDING = 12

// ===== COMPONENT =============================================================
/**
 * Floating surface below the button that opens it, e.g. to insert a
 * visual. Where it does not fit it turns to the other side. It takes the
 * focus itself, so nothing inside looks chosen before Tab. A press
 * elsewhere, Escape or `ClosePopover` inside closes it. The last two hand
 * the focus back to the button at once, so what a pick inside brings about,
 * e.g. a new visual, can still take it.
 * @param props Name, place at the button, content and the button.
 */
function Popover({
  children,
  label,
  placement = 'bottom-start',
  renderTrigger,
}: PopoverProps) {
  const [isOpen, setIsOpen] = useState(false)
  const {
    context,
    floatingStyles,
    refs: { domReference, floating, setFloating, setReference },
  } = useFloating<HTMLButtonElement>({
    open: isOpen,
    placement,
    strategy: 'fixed',
    onOpenChange: (nextIsOpen, _event, reason) => {
      if (reason === 'escape-key') {
        closeToTrigger()
      } else {
        setIsOpen(nextIsOpen)
      }
    },
    whileElementsMounted: autoUpdate,
    middleware: [
      offset(TRIGGER_GAP),
      flip({ padding: WINDOW_PADDING }),
      shift({ padding: WINDOW_PADDING }),
    ],
  })
  const { getFloatingProps } = useInteractions([
    useDismiss(context),
    useRole(context, { role: 'dialog' }),
  ])

  /** Closes the popover and gives the focus back to the button. */
  function closeToTrigger(): void {
    if (domReference.current instanceof HTMLElement) {
      domReference.current.focus()
    }
    setIsOpen(false)
  }

  return (
    <>
      {renderTrigger({
        'aria-expanded': isOpen,
        'aria-haspopup': 'dialog',
        ref: setReference,
        onClick: () => setIsOpen(!isOpen),
      })}
      {isOpen ? (
        <FloatingPortal>
          <FloatingFocusManager
            context={context}
            initialFocus={floating}
            modal={false}
            returnFocus={false}
          >
            <div
              className="popover glass glass-thick"
              ref={setFloating}
              style={floatingStyles}
              {...getFloatingProps({ 'aria-label': label })}
            >
              <ClosePopover value={closeToTrigger}>{children}</ClosePopover>
            </div>
          </FloatingFocusManager>
        </FloatingPortal>
      ) : null}
    </>
  )
}

export default Popover
