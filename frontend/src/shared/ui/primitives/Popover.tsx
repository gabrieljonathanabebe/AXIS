import {
  autoUpdate,
  flip,
  FloatingFocusManager,
  FloatingNode,
  FloatingPortal,
  offset,
  safePolygon,
  shift,
  size,
  useDismiss,
  useFloating,
  useFloatingNodeId,
  useHover,
  useInteractions,
  useRole,
} from '@floating-ui/react'
import { useLayoutEffect, useState } from 'react'

import { ClosePopover, OpenedByHover } from './popoverContext'

import type { Placement } from '@floating-ui/react'
import type {
  KeyboardEventHandler,
  ReactNode,
  RefCallback,
  RefObject,
} from 'react'
import type { Position } from '@/shared/blocks/position'

// ===== TYPES =================================================================
/** What a popover holds, for screen readers. */
type PopoverRole = 'dialog' | 'listbox' | 'menu'

/** What the button that opens a popover needs; spread it onto the button. */
export type PopoverTriggerProps = {
  'aria-expanded': boolean
  'aria-haspopup': PopoverRole
  ref: RefCallback<HTMLButtonElement>
  onClick: () => void
}

type PopoverProps = {
  children: ReactNode
  label: string
  opensOnHover?: boolean
  placement?: Placement
  point?: Position | null
  renderTrigger: (props: PopoverTriggerProps) => ReactNode
  returnFocusRef?: RefObject<HTMLElement | null>
  role?: PopoverRole
  onClose?: () => void
  onKeyDown?: KeyboardEventHandler<HTMLElement>
}

// ===== CONSTANTS =============================================================
/** Room between the popover and its trigger, in pixels. */
const TRIGGER_GAP = 8

/** Room it keeps to the edge of the window, as the fields of a panel do. */
const WINDOW_PADDING = 8

/** Hands the width of the trigger to the CSS, e.g. for a select. */
const TRIGGER_WIDTH = size({
  apply: ({ elements, rects }) => {
    elements.floating.style.setProperty(
      '--trigger-width',
      `${rects.reference.width}px`,
    )
  },
})

// ===== COMPONENT =============================================================
/**
 * Floating surface below the button that opens it, e.g. to insert a
 * visual. Where it does not fit it turns to the other side. It takes the
 * focus itself, so nothing inside looks chosen before Tab, unless something
 * inside has `autoFocus`. A press elsewhere, Escape or `ClosePopover` inside
 * closes it. The last two hand the focus back at once, so what a pick inside
 * brings about, e.g. a new visual, can still take it. A popover opened from
 * within another one closes first; with `opensOnHover` the pointer opens it
 * too, and may cross other buttons on its way into it.
 * @param props Name, role, content, the button and the place at it. A
 *   `point` in the window opens it there, e.g. after a right click;
 *   `returnFocusRef` gets the focus back in place of the button.
 */
function Popover({
  children,
  label,
  opensOnHover = false,
  placement = 'bottom-start',
  point = null,
  renderTrigger,
  returnFocusRef,
  role = 'dialog',
  onClose,
  onKeyDown,
}: PopoverProps) {
  const [isOpenAtTrigger, setIsOpenAtTrigger] = useState(false)
  const [isOpenByHover, setIsOpenByHover] = useState(false)
  const isOpen = isOpenAtTrigger || point !== null
  const nodeId = useFloatingNodeId()
  const {
    context,
    floatingStyles,
    refs: {
      domReference,
      floating,
      setFloating,
      setPositionReference,
      setReference,
    },
  } = useFloating<HTMLButtonElement>({
    nodeId,
    open: isOpen,
    placement: point ? 'bottom-start' : placement,
    strategy: 'fixed',
    onOpenChange: (nextIsOpen, _event, reason) => {
      if (nextIsOpen) {
        setIsOpenAtTrigger(true)
        setIsOpenByHover(true)
      } else if (reason === 'escape-key' || reason === 'hover') {
        closeAndReturn()
      } else {
        close()
      }
    },
    whileElementsMounted: autoUpdate,
    middleware: [
      offset(point ? 0 : TRIGGER_GAP),
      flip({ padding: WINDOW_PADDING }),
      shift({ padding: WINDOW_PADDING }),
      TRIGGER_WIDTH,
    ],
  })
  const { getFloatingProps } = useInteractions([
    useDismiss(context),
    useHover(context, {
      enabled: opensOnHover,
      handleClose: safePolygon({
        blockPointerEvents: true,
        requireIntent: false,
      }),
    }),
    useRole(context, { role }),
  ])

  useLayoutEffect(() => {
    setPositionReference(
      point
        ? { getBoundingClientRect: () => new DOMRect(point.x, point.y) }
        : domReference.current,
    )
  }, [domReference, point, setPositionReference])

  /** Closes the popover, wherever it was opened. */
  function close(): void {
    setIsOpenAtTrigger(false)
    setIsOpenByHover(false)
    onClose?.()
  }

  /** Closes the popover and gives the focus back. */
  function closeAndReturn(): void {
    const target = (returnFocusRef ?? domReference).current
    if (target instanceof HTMLElement) {
      target.focus({ preventScroll: true })
    }
    close()
  }

  return (
    <FloatingNode id={nodeId}>
      {renderTrigger({
        'aria-expanded': isOpen,
        'aria-haspopup': role,
        ref: setReference,
        onClick: () => (isOpen ? close() : setIsOpenAtTrigger(true)),
      })}
      {isOpen ? (
        <FloatingPortal>
          <FloatingFocusManager
            context={context}
            initialFocus={isOpenByHover ? -1 : floating}
            modal={false}
            returnFocus={false}
          >
            <div
              className="popover"
              ref={setFloating}
              style={floatingStyles}
              {...getFloatingProps({ 'aria-label': label, onKeyDown })}
            >
              <OpenedByHover value={isOpenByHover}>
                <ClosePopover value={closeAndReturn}>{children}</ClosePopover>
              </OpenedByHover>
            </div>
          </FloatingFocusManager>
        </FloatingPortal>
      ) : null}
    </FloatingNode>
  )
}

export default Popover
