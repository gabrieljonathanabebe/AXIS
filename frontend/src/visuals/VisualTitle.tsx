import { getTitleCss } from '@/shared/blocks/title'

import type { Title } from '@/shared/blocks/title'

// ===== TYPES =================================================================
type VisualTitleProps = { text: string; title: Title }

// ===== COMPONENT =============================================================
/**
 * Title above the content of any visual.
 * @param props Resolved title and its text, own or default.
 * @returns The title, or nothing while it is hidden.
 */
function VisualTitle({ text, title }: VisualTitleProps) {
  if (!title.visible) {
    return null
  }
  return (
    <div className="visual-title" style={getTitleCss(title)}>
      {text}
    </div>
  )
}

export default VisualTitle
