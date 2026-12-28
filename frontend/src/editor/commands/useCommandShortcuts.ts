import { useEffect, useEffectEvent } from 'react'

import type { CommandShortcut, EditorCommands } from './commands'

// ===== HELPERS ===============================================================
/** Whether a key press belongs to a text the user is typing. */
function isEditableTarget(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || target.matches('input, select, textarea'))
  )
}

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
 * Runs commands by keyboard, anywhere but in a text field. In a hidden
 * workspace the shortcuts rest.
 * @param commands Commands of the editor.
 */
export function useCommandShortcuts(commands: EditorCommands): void {
  const handleKeyDown = useEffectEvent((event: KeyboardEvent): void => {
    if (event.defaultPrevented || isEditableTarget(event.target)) {
      return
    }
    const command = Object.values(commands).find(({ shortcuts }) => {
      return shortcuts.some((shortcut) => matchesShortcut(event, shortcut))
    })
    if (command?.isEnabled) {
      event.preventDefault()
      command.run()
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
