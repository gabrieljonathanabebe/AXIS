import type { LucideIcon } from 'lucide-react'
import type { AnyFormContext, ControlKindForm } from '@/shared/ui/form/Control'
import type { GroupForm } from '@/shared/ui/form/Group'

/** What the row of an entry says, e.g. "Drop" and, dimmed, "12 px". */
export type ListItemSummary = {
  detail?: string
  icon?: LucideIcon
  label: string
}

/**
 * List of equal entries. `show` says where an entry is edited: `inline`
 * in its row, e.g. a paint of the page, or in a `popover` that opens from
 * its summary, e.g. a shadow.
 */
export type ListControlForm<TItem, TContext extends AnyFormContext> = {
  createItem: () => TItem
  kind: 'list'
} & (
  | { control: ControlKindForm<TItem, TContext>; show: 'inline' }
  | ([TItem] extends [object]
      ? {
          form: GroupForm<TItem, TContext>
          getSummary: (item: TItem) => ListItemSummary
          show: 'popover'
        }
      : never)
)
