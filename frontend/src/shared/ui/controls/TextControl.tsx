import TextInput from '@/shared/ui/primitives/TextInput'

import type { ControlProps } from '@/shared/ui/form/Control'

// ===== TYPES =================================================================
/**
 * Free text, e.g. the text of a title. `toValue` turns what was typed into
 * what is stored, e.g. a blank text into null for the default title.
 */
export type TextControlForm = {
  kind: 'text'
  toValue?: (typed: string) => string | null
}

// ===== COMPONENT =============================================================
/**
 * Text field that shows every key at once on the page. Empty it shows the
 * text that applies instead, muted, e.g. the default title.
 * @param props Form with label, value and handler.
 */
function TextControl({
  form,
  resolved,
  value,
  onChange,
}: ControlProps<TextControlForm, string | null>) {
  const { label, toValue } = form
  return (
    <TextInput
      label={label}
      placeholder={resolved ?? undefined}
      value={value ?? ''}
      onValueChange={(typed) => onChange(toValue ? toValue(typed) : typed)}
    />
  )
}

export default TextControl
