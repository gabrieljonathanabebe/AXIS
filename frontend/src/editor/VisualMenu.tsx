import {
  autoUpdate,
  detectOverflow,
  FloatingPortal,
  hide,
  useFloating,
} from '@floating-ui/react'
import { Ellipsis } from 'lucide-react'
import { useLayoutEffect } from 'react'

import IconButton from '@/shared/ui/primitives/IconButton'
import Menu from '@/shared/ui/primitives/Menu'
import { formatShortcut } from './commands/formatShortcut'
import { findCanvas } from './findCanvas'

import type { Middleware, MiddlewareState } from '@floating-ui/react'
import type { RefObject } from 'react'
import type { Position } from '@/shared/blocks/position'
import type { MenuItem } from '@/shared/ui/primitives/Menu'
import type { EditorCommand, EditorCommands } from './commands/commands'

// ===== TYPES =================================================================
type VisualMenuProps = {
  commands: EditorCommands
  itemRef: RefObject<HTMLElement | null>
  point: Position | null
  onClose: () => void
}

// ===== CONSTANTS =============================================================
/** Room between the button and the visual, in pixels. */
const BUTTON_GAP = 4

/** Room to the corner inside the visual, clear of its handle, in pixels. */
const CORNER_INSET = 12

// ===== HELPERS ===============================================================
/** How far the visual reaches out of the visible part of the page. */
function getVisualOverflow(state: MiddlewareState) {
  return {
    boundary: findCanvas(state.elements.reference) ?? undefined,
    elementContext: 'reference' as const,
  }
}

/**
 * Puts the button above the top right corner of the visual. Where the page
 * shows no room for it, it stands below, else inside at the bottom right.
 */
const PLACE_BUTTON: Middleware = {
  name: 'placeButton',
  fn: async (state) => {
    const { floating, reference } = state.rects
    const { bottom, top } = await detectOverflow(
      state,
      getVisualOverflow(state),
    )
    const right = reference.x + reference.width - floating.width
    const end = reference.y + reference.height
    const neededRoom = floating.height + BUTTON_GAP
    if (-top >= neededRoom) {
      return { x: right, y: reference.y - neededRoom }
    }
    if (-bottom >= neededRoom) {
      return { x: right, y: end + BUTTON_GAP }
    }
    const visibleEnd = end - Math.max(bottom, 0)
    return {
      x: right - CORNER_INSET,
      y: visibleEnd - floating.height - CORNER_INSET,
    }
  },
}

/** Shows a command as a line of the menu. */
function toMenuItem(command: EditorCommand): MenuItem {
  const { icon, isEnabled, label, run, shortcuts } = command
  return {
    icon,
    isDisabled: !isEnabled,
    label,
    shortcut: formatShortcut(shortcuts[0]),
    onSelect: run,
  }
}

// ===== COMPONENT =============================================================
/**
 * Button ⋯ at the active visual with what can be done with it; a right
 * click opens the same menu at the pointer. Both belong to the editor, so
 * they lie outside of the page and keep the colors of the app. The keyboard
 * has the shortcuts, Tab leaves the button out.
 * @param props The commands, the element of the visual, the point of a
 *   right click and what happens when the menu closes.
 */
function VisualMenu({ commands, itemRef, point, onClose }: VisualMenuProps) {
  const {
    floatingStyles,
    middlewareData,
    refs: { setFloating, setReference },
  } = useFloating({
    middleware: [PLACE_BUTTON, hide(getVisualOverflow)],
    strategy: 'fixed',
    whileElementsMounted: autoUpdate,
  })

  useLayoutEffect(() => {
    setReference(itemRef.current)
  }, [itemRef, setReference])

  return (
    <FloatingPortal>
      <div
        className="visual-menu pill"
        ref={setFloating}
        style={{
          ...floatingStyles,
          visibility: middlewareData.hide?.referenceHidden
            ? 'hidden'
            : undefined,
        }}
      >
        <Menu
          items={[
            toMenuItem(commands['visual.duplicate']),
            toMenuItem(commands['visual.delete']),
          ]}
          label="Visual actions"
          placement="bottom-end"
          point={point}
          renderTrigger={(triggerProps) => (
            <IconButton
              {...triggerProps}
              label="Visual actions"
              size="sm"
              tabIndex={-1}
              variant="accent"
            >
              <Ellipsis size={16} />
            </IconButton>
          )}
          returnFocusRef={itemRef}
          onClose={onClose}
        />
      </div>
    </FloatingPortal>
  )
}

export default VisualMenu
