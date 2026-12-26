import { getTitleCss } from '@/shared/blocks/title'

import type { Title } from '@/shared/blocks/title'

import './PartTitle.css'

// ===== TYPES =================================================================
/** Direction of a title: along X, or upright, read from bottom to top. */
type PartTitleOrientation = 'horizontal' | 'vertical'

type PartTitleProps = {
  orientation: PartTitleOrientation
  text: string
  title: Title
}

// ===== COMPONENT =============================================================
/**
 * Title of a part of a chart, e.g. an axis or the color scale, as HTML in
 * its own area. Upright it reads from bottom to top, so `start` is at the
 * bottom, on the Y axis as on the color scale.
 * @param props Title, its text (own or the default) and its direction.
 * @returns The title, or nothing while it is hidden or its text is empty.
 */
function PartTitle({ orientation, text, title }: PartTitleProps) {
  if (!title.visible || text === '') {
    return null
  }
  return (
    <div className={`part-title is-${orientation}`} style={getTitleCss(title)}>
      {text}
    </div>
  )
}

export default PartTitle
