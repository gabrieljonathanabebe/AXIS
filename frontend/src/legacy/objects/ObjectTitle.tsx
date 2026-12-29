import { getTextStyleCss } from '@/legacy/shared/textStyle'
import { toTitleText } from '@/legacy/shared/title'
import EditableText from '@/legacy/shared/ui/primitives/EditableText'
import { getObjectFormatHintProps } from './elementRect'
import { getObjectDefinition } from './objectRegistry'

import type { DataField } from '@/legacy/datasets/types'
import type {
  ObjectActions,
  ShowFormatHint,
  TitleFormatElement,
} from './object'
import type { ObjectInstance } from './objectRegistry'

// ===== TYPES =================================================================
type ObjectTitleProps = {
  actions: ObjectActions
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

  return (
    <div className="chart-item-header" style={getTextStyleCss(title.textStyle)}>
      <EditableText
        label={`${label} title`}
        placeholder={getDefaultTitle(object, fields)}
        value={title.text ?? ''}
        onCommit={(text) => {
          actions.updateContainer({
            title: { ...title, text: toTitleText(text) },
          })
        }}
        {...getObjectFormatHintProps('title', onFormatHint)}
      />
    </div>
  )
}

export default ObjectTitle
