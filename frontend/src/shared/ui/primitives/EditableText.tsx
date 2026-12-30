import { useRef, useState } from 'react'

import TextInput from '@/shared/ui/primitives/TextInput'

// ===== TYPES =================================================================
type EditableTextProps = {
  isReady?: boolean
  label: string
  placeholder: string
  value: string
  onCommit: (value: string) => void
  onEditingChange?: (isEditing: boolean) => void
}

// ===== COMPONENT =============================================================
/**
 * Shows a text that turns into an input on a click. While it is not ready
 * a click does nothing here, e.g. the one that activates a visual; only
 * the next one edits its title.
 * @param props Label, text, what an empty one shows, and the callbacks.
 */
function EditableText({
  isReady = true,
  label,
  placeholder,
  value,
  onCommit,
  onEditingChange,
}: EditableTextProps) {
  const wasReadyRef = useRef(false)
  const [isEditing, setIsEditing] = useState(false)

  /** Starts or ends the edit and tells the parent. */
  function changeEditing(nextIsEditing: boolean): void {
    setIsEditing(nextIsEditing)
    onEditingChange?.(nextIsEditing)
  }

  if (isEditing) {
    return (
      <TextInput
        label={label}
        placeholder={placeholder}
        value={value}
        variant="inline"
        onClose={() => changeEditing(false)}
        onMouseDown={(event) => event.stopPropagation()}
        onValueChange={onCommit}
      />
    )
  }

  return (
    <button
      aria-label={`Edit ${label.toLowerCase()}`}
      className={`editable-text ${isReady ? 'is-ready' : ''}`}
      type="button"
      onClick={(event) => {
        const isFromKeyboard = event.detail === 0
        if (isFromKeyboard || wasReadyRef.current) {
          changeEditing(true)
        }
      }}
      onPointerDown={() => {
        wasReadyRef.current = isReady
      }}
    >
      {value.trim() || placeholder}
    </button>
  )
}

export default EditableText
