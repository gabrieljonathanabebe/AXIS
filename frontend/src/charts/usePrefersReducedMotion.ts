import { useSyncExternalStore } from 'react'

// ===== CONSTANTS =============================================================
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

// ===== HELPERS ===============================================================
/**
 * Calls back when the motion setting of the system changes.
 * @param onChange Callback of React's external store.
 * @returns Function that stops listening.
 */
function subscribe(onChange: () => void): () => void {
  const query = window.matchMedia(REDUCED_MOTION_QUERY)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

/** Tells whether the system asks for reduced motion right now. */
function getSnapshot(): boolean {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches
}

// ===== HOOK ==================================================================
/**
 * Whether the system asks for reduced motion; charts then draw without
 * animation, like the CSS of the object frame.
 * @returns True while reduced motion is on.
 */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot)
}
