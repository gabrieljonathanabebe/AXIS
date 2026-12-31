import { useEffect, useEffectEvent } from 'react'

import { findCanvas } from '@/editor/findCanvas'
import { isEditableTarget } from './isEditableTarget'

import type { CommandShortcut, EditorCommands } from './commands'

// ===== HELPERS ===============================================================
/** Whether exactly the keys of a shortcut are pressed. */
function matchesShortcut(
  event: KeyboardEvent,
  shortcut: CommandShortcut,
): boolean {
  const hasMod = event.metaKey || event.ctrlKey
  return (
    event.key.toLowerCase() === shortcut.key &&
    hasMod === (shortcut.mod ?? false) &&
    event.shiftKey === (shortcut.shift ?? false) &&
    !event.altKey
  )
}

// ===== HOOK ==================================================================
/**
 * Runs commands by keyboard, anywhere but in a text field; those for a
 * visual only with the focus on the canvas, and once per press: a held key
 * would go on with the neighbor. In a hidden workspace the shortcuts rest.
 * @param commands Commands of the editor.
 */
export function useCommandShortcuts(commands: EditorCommands): void {
  const handleKeyDown = useEffectEvent((event: KeyboardEvent): void => {
    if (event.defaultPrevented || isEditableTarget(event.target)) {
      return
    }
    const isOnCanvas = findCanvas(event.target) !== null
    const command = Object.values(commands).find(({ scope, shortcuts }) => {
      return (
        (scope === 'global' || isOnCanvas) &&
        shortcuts.some((shortcut) => matchesShortcut(event, shortcut))
      )
    })
    if (command?.isEnabled) {
      event.preventDefault()
      if (command.scope === 'global' || !event.repeat) {
        command.run()
      }
    }
  })

  useEffect(() => {
    /** Hands every key press to the latest commands. */
    function listener(event: KeyboardEvent): void {
      handleKeyDown(event)
    }
    window.addEventListener('keydown', listener)
    return () => window.removeEventListener('keydown', listener)
  }, [])
}
