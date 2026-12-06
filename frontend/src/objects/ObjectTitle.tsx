import { getTextStyleCss } from '@/shared/textStyle'
import { toTitleText } from '@/shared/title'
import EditableText from '@/shared/ui/EditableText'
import { getRectInFrame } from './elementRect'
import { getObjectDefinition } from './objectRegistry'

import type { DataField } from '@/datasets/types'
import type { CanvasActions } from '@/workspace/types'
import type { ShowFormatHint, TitleFormatElement } from './object'
import type { ObjectInstance } from './objectRegistry'

// ===== TYPES =================================================================
type ObjectTitleProps = {
  actions: CanvasActions
  fields: DataField[]
  object: ObjectInstance
  onFormatHint: ShowFormatHint<TitleFormatElement>
}

// ===== COMPONENT =============================================================
/**
 * Shows the title of any object above its content, editable in place.
 * Without an own text it shows the default title of the kind as
 * placeholder; it reports itself as format hint.
 */
function ObjectTitle({
  actions,
  fields,
  object,
  onFormatHint,
}: ObjectTitleProps) {
  const { title } = object.container
  const { getDefaultTitle, label } = getObjectDefinition(object.kind)
  if (!title.visible) {
    return null
  }

  /**
   * Remembers the title as format hint.
   * @param target Title text under the pointer.
   */
  function showTitleHint(target: HTMLElement): void {
    const rect = getRectInFrame(target)
    if (rect) {
      onFormatHint({ element: 'title', rect })
    }
  }

  return (
    <div className="chart-item-header" style={getTextStyleCss(title.textStyle)}>
      <EditableText
        formatElement="title"
        label={`${label} title`}
        placeholder={getDefaultTitle(object, fields)}
        value={title.text ?? ''}
        onCommit={(text) => {
          actions.updateObjectContainer(object.id, {
            title: { ...title, text: toTitleText(text) },
          })
        }}
        onPointerEnter={(event) => showTitleHint(event.currentTarget)}
        onPointerLeave={() => onFormatHint(null)}
      />
    </div>
  )
}

export default ObjectTitle
