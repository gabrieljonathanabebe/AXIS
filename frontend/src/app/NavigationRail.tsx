import { Database, LayoutDashboard, Moon, Sun } from 'lucide-react'

import IconButton from '@/shared/ui/primitives/IconButton'
import { useDocumentTheme } from './useDocumentTheme'

import type { LucideIcon } from 'lucide-react'

// ===== TYPES =================================================================
/** Areas of the app, each named after what is worked on. */
export type WorkspaceId = 'dashboards' | 'datasets'

type NavigationRailItem = {
  icon: LucideIcon
  label: string
  value: WorkspaceId
}

type NavigationRailProps = {
  activeWorkspace: WorkspaceId
  onWorkspaceChange: (workspace: WorkspaceId) => void
}

// ===== CONSTANTS =============================================================
const ITEMS: NavigationRailItem[] = [
  { icon: LayoutDashboard, label: 'Dashboards', value: 'dashboards' },
  { icon: Database, label: 'Datasets', value: 'datasets' },
]

// ===== COMPONENT =============================================================
/**
 * Top level of the app: brand, workspaces and, at the bottom, the switch
 * between the light and the dark theme.
 */
function NavigationRail({
  activeWorkspace,
  onWorkspaceChange,
}: NavigationRailProps) {
  const [theme, setTheme] = useDocumentTheme()
  const nextTheme = theme === 'dark' ? 'light' : 'dark'
  const ThemeIcon = theme === 'dark' ? Sun : Moon
  return (
    <div className="navigation-rail">
      <h1 className="navigation-rail-brand" aria-label="Cevyn">
        C
      </h1>
      <nav className="navigation-rail-items" aria-label="Workspaces">
        {ITEMS.map(({ icon: Icon, label, value }) => {
          const isActive = value === activeWorkspace
          return (
            <IconButton
              aria-current={isActive ? 'page' : undefined}
              isActive={isActive}
              label={label}
              variant="ghost"
              onClick={() => onWorkspaceChange(value)}
              key={value}
            >
              <Icon size={18} />
            </IconButton>
          )
        })}
      </nav>
      <IconButton
        label={`Switch to ${nextTheme} theme`}
        variant="ghost"
        onClick={() => setTheme(nextTheme)}
      >
        <ThemeIcon size={18} />
      </IconButton>
    </div>
  )
}

export default NavigationRail
