import { Activity, useId, useRef } from 'react'

import Button from '@/shared/ui/primitives/Button'

import type { LucideIcon } from 'lucide-react'
import type { KeyboardEvent, ReactNode } from 'react'

// ===== TYPES =================================================================
/** One view behind a tab; the icon only decorates the label. */
export type TabItem<TValue extends string> = {
  content: ReactNode
  icon: LucideIcon
  label: string
  value: TValue
}

type TabsProps<TValue extends string> = {
  items: TabItem<TValue>[]
  label: string
  value: TValue
  onValueChange: (value: TValue) => void
}

// ===== COMPONENT =============================================================
/**
 * Switches between views of a panel. The arrow keys, Home and End move
 * along the tabs and open them at once; a hidden view keeps its state.
 * @param props Tabs with their views, name, open tab and handler.
 */
function Tabs<TValue extends string>({
  items,
  label,
  value,
  onValueChange,
}: TabsProps<TValue>) {
  const id = useId()
  const listRef = useRef<HTMLDivElement | null>(null)

  /**
   * Opens the tab a key leads to and moves the focus there.
   * @param event Key press on a tab.
   */
  function handleKeyDown(event: KeyboardEvent): void {
    const index = items.findIndex((item) => item.value === value)
    const lastIndex = items.length - 1
    const indexes: Partial<Record<string, number>> = {
      ArrowLeft: index === 0 ? lastIndex : index - 1,
      ArrowRight: index === lastIndex ? 0 : index + 1,
      End: lastIndex,
      Home: 0,
    }
    const nextIndex = indexes[event.key]
    if (nextIndex !== undefined) {
      event.preventDefault()
      onValueChange(items[nextIndex].value)
      listRef.current?.querySelectorAll('button')[nextIndex].focus()
    }
  }

  return (
    <div className="tabs">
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
              aria-selected={isSelected}
              className="tabs-tab"
              id={`${id}-${item.value}-tab`}
              isActive={isSelected}
              role="tab"
              size="sm"
              tabIndex={isSelected ? 0 : -1}
              variant="ghost"
              onClick={() => onValueChange(item.value)}
              key={item.value}
            >
              <item.icon size={14} />
              {item.label}
            </Button>
          )
        })}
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
