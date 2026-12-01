import { Minus, Settings2 } from 'lucide-react'
import { Children } from 'react'

import Editor from '../containers/Editor'
import IconButton from '../primitives/IconButton'
import Popover from '../primitives/Popover'

import type { ReactNode } from 'react'

// ===== TYPES =================================================================
/**
 * Gear of a row that opens rare settings in an editor with a header, e.g.
 * the color range of a scale.
 */
export type RowDetails = {
  content: ReactNode
  label: string
}

/** Minus of a row that removes what it edits, e.g. one fill of a list. */
export type RowRemove = {
  label: string
  onRemove: () => void
}

type RowProps = {
  children: ReactNode
  details?: RowDetails
  isSelected?: boolean
  label?: string
  remove?: RowRemove
}

// ===== CONSTANTS =============================================================
/**
 * Layout of a row without label by its number of controls: one goes
 * across both field columns, three put the first into a narrow lead
 * column, e.g. the position of a gradient stop.
 */
const COMPACT_LAYOUTS: Record<number, string> = { 1: 'is-wide', 3: 'has-lead' }

// ===== COMPONENT =============================================================
/**
 * One row of controls. With a label, the label stands left of the
 * controls. Without one, the row sits on the fixed grid of the format
 * panel: two field columns and an action column that stays reserved when
 * empty, so fields and actions of all rows line up with the actions of
 * the group headings. Two controls sit side by side, one alone goes
 * across both field columns, so no row is half empty; of three, the
 * first stands in a narrow lead column. A condition that yields `null`
 * does not count, a control that renders nothing does. The action column
 * holds one icon: the minus of `remove`, else the gear of `details` that
 * opens rare settings. `isSelected` makes the row part of a selectable
 * list, e.g. the stops of a gradient, and highlights it when true.
 * @param props Controls, optional label, icon and selection.
 */
function Row({ children, details, isSelected, label, remove }: RowProps) {
  const selectionClass =
    isSelected === undefined
      ? ''
      : `is-selectable ${isSelected ? 'is-selected' : ''}`
  /**
   * The one icon of the row: a minus or a gear that opens the details.
   * @returns The icon, or nothing.
   */
  function getIcon(): ReactNode {
    if (remove) {
      return (
        <IconButton
          label={remove.label}
          size="xs"
          variant="ghost"
          onClick={remove.onRemove}
        >
          <Minus size={14} />
        </IconButton>
      )
    }
    if (details) {
      return (
        <Popover
          label={details.label}
          variant="editor"
          renderTrigger={(triggerProps) => (
            <IconButton
              {...triggerProps}
              isActive={triggerProps['aria-expanded']}
              label={`Advanced ${details.label.toLowerCase()}`}
              size="xs"
              variant="ghost"
            >
              <Settings2 size={14} />
            </IconButton>
          )}
        >
          <Editor title={details.label}>{details.content}</Editor>
        </Popover>
      )
    }
    return null
  }
  if (!label) {
    const icon = getIcon()
    const layoutClass = COMPACT_LAYOUTS[Children.toArray(children).length]
    return (
      <div className={`row row-compact ${layoutClass ?? ''} ${selectionClass}`}>
        {children}
        {icon ? <div className="row-icon">{icon}</div> : null}
      </div>
    )
  }
  return (
    <div className={`row ${selectionClass}`}>
      <span className="row-label">{label}</span>
      <div className="row-control">{children}</div>
    </div>
  )
}

export default Row
