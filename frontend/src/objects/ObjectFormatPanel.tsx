import { capitalize } from '@/shared/format/capitalize'
import FormatPanel from '@/shared/ui/containers/FormatPanel'
import ContainerElement from './ContainerElement'
import {
  getObjectFormatElementOptions,
  getObjectParentFormatElement,
} from './objectFormatElement'
import { getObjectDefinition } from './objectRegistry'

import type { ResolvedStyle } from '@/dashboardStyle/types'
import type { DataField } from '@/datasets/types'
import type { ObjectDispatch } from './object'
import type {
  ObjectContentAction,
  ObjectFormatElement,
  ObjectInstance,
} from './objectRegistry'

// ===== TYPES =================================================================
type ObjectFormatPanelProps = {
  dispatch: ObjectDispatch<ObjectContentAction>
  /** Element shown; a small one opens its parent and scrolls to its group. */
  element: ObjectFormatElement
  fields: DataField[]
  isCollapsed: boolean
  object: ObjectInstance
  style: ResolvedStyle
  onElementChange: (element: ObjectFormatElement) => void
  onToggleCollapse: () => void
}

// ===== COMPONENT =============================================================
/**
 * Format panel of the selected object, the same for every kind; it
 * changes the object through `dispatch`, its container as well. The
 * element select lists the container, e.g. "Chart", and the elements the
 * object has now. The container shows its groups with the title first;
 * every other element comes from the blueprint of the kind, with its
 * eye in the panel head. A small element, e.g. a data label, opens its
 * parent and scrolls to its group.
 */
function ObjectFormatPanel({
  dispatch,
  element,
  fields,
  isCollapsed,
  object,
  style,
  onElementChange,
  onToggleCollapse,
}: ObjectFormatPanelProps) {
  const definition = getObjectDefinition(object.kind)
  const parentElement = getObjectParentFormatElement(object, element)
  const entry = definition.formatElements[parentElement]
  const elementProps = {
    actions: definition.createActions(object.id, dispatch, style),
    fields,
    object,
    style,
  }
  return (
    <FormatPanel
      elementSelect={{
        element: parentElement,
        options: getObjectFormatElementOptions(object, fields),
        onChange: onElementChange,
      }}
      isCollapsed={isCollapsed}
      label={`${capitalize(definition.label)} format`}
      revealedGroup={element}
      visibility={entry?.visibility?.(elementProps)}
      onToggleCollapse={onToggleCollapse}
    >
      {entry ? (
        entry.render(elementProps)
      ) : (
        <ContainerElement
          defaultTitle={definition.getDefaultTitle(object, fields)}
          label="Container"
          minSize={definition.minSize}
          value={object.container}
          onChange={(container) => {
            dispatch({
              type: 'object/updateContainer',
              objectId: object.id,
              patch: container,
            })
          }}
        />
      )}
    </FormatPanel>
  )
}

export default ObjectFormatPanel
