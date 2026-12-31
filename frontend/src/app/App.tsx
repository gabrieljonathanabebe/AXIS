import { Activity, useState } from 'react'

import { DatasetsProvider } from '@/datasets/DatasetsProvider'
import { EditorProvider } from '@/editor/EditorProvider'
import ErrorBoundary from '@/shared/ui/display/ErrorBoundary'
import { createExampleDashboard } from './exampleDashboard'
import NavigationRail from './NavigationRail'
import DashboardsWorkspace from './workspaces/DashboardsWorkspace'
import DatasetsWorkspace from './workspaces/DatasetsWorkspace'

import type { WorkspaceId } from './NavigationRail'

/** Dashboard of `?example=<style>`; goes away once fields can be picked. */
const EXAMPLE_DASHBOARD = createExampleDashboard(window.location.search)

/**
 * Puts the app together: the rail and one workspace at a time. The hidden
 * workspace keeps its state, while its effects and shortcuts rest.
 */
function App() {
  const [workspace, setWorkspace] = useState<WorkspaceId>('dashboards')
  return (
    <DatasetsProvider>
      <div className="app">
        <NavigationRail
          activeWorkspace={workspace}
          onWorkspaceChange={setWorkspace}
        />
        <Activity mode={workspace === 'dashboards' ? 'visible' : 'hidden'}>
          <EditorProvider initialDashboard={EXAMPLE_DASHBOARD}>
            <ErrorBoundary>
              <DashboardsWorkspace />
            </ErrorBoundary>
          </EditorProvider>
        </Activity>
        <Activity mode={workspace === 'datasets' ? 'visible' : 'hidden'}>
          <ErrorBoundary>
            <DatasetsWorkspace />
          </ErrorBoundary>
        </Activity>
      </div>
    </DatasetsProvider>
  )
}

export default App
