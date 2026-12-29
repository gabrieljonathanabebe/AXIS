import { useSyncExternalStore } from 'react'

// ===== TYPES =================================================================
/** Theme of the app, not the style of a dashboard. */
type DocumentTheme = 'dark' | 'light'

// ===== HELPERS ===============================================================
/**
 * Calls back when the theme on the document root changes.
 * @param onChange Callback of React's external store.
 * @returns Function that stops observing.
 */
function subscribe(onChange: () => void): () => void {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, {
    attributeFilter: ['data-theme'],
  })
  return () => observer.disconnect()
}

/** Reads the theme on the document root; dark is the default. */
function getSnapshot(): DocumentTheme {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
}

/** Writes the theme to the document root, where the tokens read it. */
function setDocumentTheme(theme: DocumentTheme): void {
  document.documentElement.dataset.theme = theme
}

// ===== HOOK ==================================================================
/**
 * Theme of the app, used like `useState`; it lasts until the next reload.
 * @returns The current theme and a function that changes it.
 */
export function useDocumentTheme() {
  return [
    useSyncExternalStore(subscribe, getSnapshot),
    setDocumentTheme,
  ] as const
}
