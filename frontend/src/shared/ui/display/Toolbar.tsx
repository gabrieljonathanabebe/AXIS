import type { ReactNode } from 'react'

type ToolbarProps = {
  center?: ReactNode
  end?: ReactNode
  start?: ReactNode
}

/**
 * Bar over a workspace for what concerns its whole document. The center
 * stays in the middle, however much stands on either side.
 */
function Toolbar({ center, end, start }: ToolbarProps) {
  return (
    <header className="toolbar">
      <div className="toolbar-start">{start}</div>
      <div className="toolbar-center">{center}</div>
      <div className="toolbar-end">{end}</div>
    </header>
  )
}

export default Toolbar
