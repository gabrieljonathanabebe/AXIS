import { Activity, useEffect, useId, useRef } from 'react'

import Button from './Button'
import { getFocusIndex } from './getFocusIndex'

import type { LucideIcon } from 'lucide-react'
import type { KeyboardEvent, ReactNode } from 'react'

// ===== TYPES =================================================================
/** One view behind a tab, dimmed while it shows something hidden. */
export type TabItem<TValue extends string> = {
  content: ReactNode
  icon: LucideIcon
  isDimmed?: boolean
  label: string
  value: TValue
}

type TabsProps<TValue extends string> = {
  action?: ReactNode
  items: TabItem<TValue>[]
  label: string
  value: TValue
  variant?: 'icon' | 'text'
  onValueChange: (value: TValue) => void
}

// ===== COMPONENT =============================================================
/**
 * Switches between views of a panel. The arrow keys, Home and End move
 * along the tabs and open them at once; a hidden view keeps its state. In
 * a row of icons the name of a tab is its tooltip; if they do not fit, they
 * scroll, and the open one always comes into view.
 * @param props Tabs with their views, name, open tab, look and handler. The
 *   action stands at the end of a row of icons and is no tab, e.g. the eye
 *   of the open view; its place stays empty without one.
 */
function Tabs<TValue extends string>({
  action,
  items,
  label,
  value,
  variant = 'text',
  onValueChange,
}: TabsProps<TValue>) {
  const id = useId()
  const listRef = useRef<HTMLDivElement | null>(null)
  const isIconRow = variant === 'icon'

  // Runs once at the start and again when the row gets narrower.
  useEffect(() => {
    const list = listRef.current
    if (!list) {
      return
    }
    const observer = new ResizeObserver(() => {
      list
        .querySelector('[aria-selected="true"]')
        ?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
    })
    observer.observe(list)
    return () => observer.disconnect()
  }, [items.length, value])

  /**
   * Opens the tab a key leads to and moves the focus there.
   * @param event Key press on a tab.
   */
  function handleKeyDown(event: KeyboardEvent): void {
    const index = items.findIndex((item) => item.value === value)
    const { key } = event
    const nextIndex = getFocusIndex(key, index, items.length, 'horizontal')
    if (nextIndex !== null) {
      event.preventDefault()
      onValueChange(items[nextIndex].value)
      listRef.current?.querySelectorAll('button')[nextIndex].focus()
    }
  }

  return (
    <div className={`tabs tabs-${variant}`}>
      <div className="tabs-bar">
        <div
          aria-label={label}
          className="tabs-list"
          ref={listRef}
          role="tablist"
          onKeyDown={handleKeyDown}
        >
          {items.map((item) => {
            const isSelected = item.value === value
            return (
              <Button
                aria-controls={`${id}-${item.value}-panel`}
                aria-label={item.label}
                aria-selected={isSelected}
                className={item.isDimmed ? 'tabs-tab is-dimmed' : 'tabs-tab'}
                id={`${id}-${item.value}-tab`}
                isActive={isSelected}
                kind={variant}
                role="tab"
                size="sm"
                tabIndex={isSelected ? 0 : -1}
                title={isIconRow ? item.label : undefined}
                variant="ghost"
                onClick={() => onValueChange(item.value)}
                key={item.value}
              >
                <item.icon size={14} />
                {isIconRow ? null : item.label}
              </Button>
            )
          })}
        </div>
        {isIconRow ? <div className="tabs-action">{action}</div> : null}
      </div>
      {items.map((item) => (
        <Activity
          mode={item.value === value ? 'visible' : 'hidden'}
          key={item.value}
        >
          <div
            aria-labelledby={`${id}-${item.value}-tab`}
            className="tabs-panel"
            id={`${id}-${item.value}-panel`}
            role="tabpanel"
          >
            {item.content}
          </div>
        </Activity>
      ))}
    </div>
  )
}

export default Tabs
