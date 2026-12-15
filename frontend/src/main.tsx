import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '@fontsource-variable/inter'
import '@fontsource-variable/inter/wght-italic.css'

/**
 * Whether the address asks for the new frontend (`?next`). Each frontend
 * loads only its own styles; the switch goes away together with `legacy/`.
 */
const isNext = new URLSearchParams(window.location.search).has('next')

if (isNext) {
  await import('./index.css')
} else {
  await import('@/legacy/index.css')
}

const { default: App } = isNext
  ? await import('@/app/App')
  : await import('@/legacy/app/App')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
