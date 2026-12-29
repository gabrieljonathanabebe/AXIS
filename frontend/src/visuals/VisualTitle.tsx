import { getTitleCss, toTitleText } from '@/shared/blocks/title'
import EditableText from '@/shared/ui/primitives/EditableText'

import type { Title } from '@/shared/blocks/title'

// ===== TYPES =================================================================
/** What makes a title editable in place; viewers get none of it. */
export type TitleEditing = {
  isReady: boolean
  onChange: (text: string | null) => void
  onEditingChange: (isEditing: boolean) => void
}

type VisualTitleProps = { editing?: TitleEditing; text: string; title: Title }

// ===== COMPONENT =============================================================
/**
 * Title above the content of any visual. With `editing` a click
 * edits the text it shows; an emptied title goes back to the default. That
 * text cuts itself, so its frame may reach out of the box of the title.
 * @param props Resolved title, its text, own or default, and the callbacks
 *   of an editor.
 * @returns The title, or nothing while it is hidden.
 */
function VisualTitle({ editing, text, title }: VisualTitleProps) {
  if (!title.visible) {
    return null
  }
  const titleCss = getTitleCss(title)
  return (
    <div
      className="visual-title"
      style={editing ? { ...titleCss, overflow: 'visible' } : titleCss}
    >
      {editing ? (
        <EditableText
          isReady={editing.isReady}
          label="Title"
          placeholder="Default title"
          value={text}
          onCommit={(typed) => editing.onChange(toTitleText(typed))}
          onEditingChange={editing.onEditingChange}
        />
      ) : (
        text
      )}
    </div>
  )
}

export default VisualTitle
