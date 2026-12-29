import { useState } from 'react'

import type { PanelLayout } from '@/shared/ui/display/Panel'

// ===== TYPES =================================================================
/** Layout of both panels; the canvas takes the rest. */
export type UseWorkspaceLayoutResult = {
  inspector: PanelLayout
  navigator: PanelLayout
}

// ===== HOOKS =================================================================
/**
 * Holds width and collapse of one panel apart, so it opens again as wide
 * as it was.
 * @param defaultWidth Width in pixels at the start and after a reset.
 * @returns The layout with what changes it.
 */
function usePanelLayout(defaultWidth: number): PanelLayout {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [width, setWidth] = useState(defaultWidth)

  /** Hides the panel or shows it again. */
  function toggle(): void {
    setIsCollapsed((current) => !current)
  }

  return { defaultWidth, isCollapsed, setWidth, toggle, width }
}

/**
 * Layout of the panels in the Dashboards workspace. It belongs to the
 * session, not to the dashboard: no undo step, not saved.
 * @returns Layout of navigator and inspector.
 */
export function useWorkspaceLayout(): UseWorkspaceLayoutResult {
  return { inspector: usePanelLayout(264), navigator: usePanelLayout(240) }
}
