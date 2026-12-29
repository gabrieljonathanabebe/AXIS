import type { ReactNode } from 'react'

type WorkspaceProps = {
  children: ReactNode
  toolbar: ReactNode
}

/**
 * Frame of a workspace: its toolbar over the whole width, below it panels
 * and content side by side.
 */
function Workspace({ children, toolbar }: WorkspaceProps) {
  return (
    <main className="workspace">
      {toolbar}
      <div className="workspace-body">{children}</div>
    </main>
  )
}

export default Workspace
